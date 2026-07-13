import React, { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc, collection, getDocs } from "firebase/firestore";
import { auth, db, googleProvider, isConfigured } from "../firebase";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Synchronize auth state
  useEffect(() => {
    if (!isConfigured) {
      // In simulation mode, load mock user if stored in localStorage
      const savedMockUser = localStorage.getItem("mock_user");
      if (savedMockUser) {
        setUser(JSON.parse(savedMockUser));
      }
      
      // Seed default mock users list if empty
      const usersList = localStorage.getItem("mock_users_list");
      if (!usersList) {
        const defaultMockUsersList = [
          {
            uid: "mock-uid-1",
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "+1 555-0199",
            role: "user",
            createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString()
          },
          {
            uid: "mock-uid-2",
            name: "Aisha Rahman",
            email: "aisha.r@farmtech.org",
            phone: "+44 20 7946 0958",
            role: "user",
            createdAt: new Date(Date.now() - 3600000 * 24 * 7).toISOString()
          },
          {
            uid: "mock-uid-3",
            name: "Carlos Gomez",
            email: "carlos.g@solargrow.com",
            phone: "+34 91 123 4567",
            role: "user",
            createdAt: new Date(Date.now() - 3600000 * 24 * 14).toISOString()
          }
        ];
        localStorage.setItem("mock_users_list", JSON.stringify(defaultMockUsersList));
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch custom user profile details from Firestore 'users' collection
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: userData.name || firebaseUser.displayName || "User",
              photoURL: firebaseUser.photoURL,
              phoneNumber: userData.phone || firebaseUser.phoneNumber || "",
              role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
              ...userData
            });
          } else {
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || "User",
              photoURL: firebaseUser.photoURL,
              phoneNumber: firebaseUser.phoneNumber || "",
              role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
            });
          }
        } catch (error) {
          console.error("Error fetching user profile from Firestore:", error);
          // Fallback to basic firebase auth details
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || "User",
            photoURL: firebaseUser.photoURL,
            phoneNumber: firebaseUser.phoneNumber || "",
            role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Email and Password Registration
  const signup = async (email, password, fullName, phoneNumber) => {
    if (!isConfigured) {
      // Mock registration
      const mockUser = {
        uid: "mock-uid-" + Math.random().toString(36).substr(2, 9),
        email,
        displayName: fullName,
        phoneNumber: phoneNumber,
        name: fullName,
        phone: phoneNumber,
        password: password, // As requested, store password
        role: email === "rebhedwip6@gmail.com" ? "admin" : "user",
        createdAt: new Date().toISOString()
      };
      localStorage.setItem("mock_user", JSON.stringify(mockUser));

      // Save to list
      const usersList = JSON.parse(localStorage.getItem("mock_users_list") || "[]");
      if (!usersList.some(u => u.email === email)) {
        usersList.push(mockUser);
        localStorage.setItem("mock_users_list", JSON.stringify(usersList));
      }
      
      setUser(mockUser);
      return mockUser;
    }

    try {
      // 1. Create authentication record
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // 2. Set display name in Auth profile
      await updateProfile(firebaseUser, { displayName: fullName });

      // 3. Create Firestore document inside 'users' collection with user details
      const userProfile = {
        uid: firebaseUser.uid,
        name: fullName,
        email: email,
        phone: phoneNumber,
        password: password, // Included as requested
        role: email === "rebhedwip6@gmail.com" ? "admin" : "user",
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, "users", firebaseUser.uid), userProfile);
      
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: fullName,
        photoURL: null,
        phoneNumber: phoneNumber,
        role: email === "rebhedwip6@gmail.com" ? "admin" : "user",
        ...userProfile
      });

      return firebaseUser;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  // Email and Password Login
  const login = async (email, password) => {
    if (!isConfigured) {
      // Mock Login
      if (email === "rebhedwip6@gmail.com" && password === "framing123") {
        const adminUser = {
          uid: "mock-admin-uid",
          email: "rebhedwip6@gmail.com",
          displayName: "Admin Dwip",
          phoneNumber: "9876543210",
          name: "Admin Dwip",
          phone: "9876543210",
          role: "admin",
          password: "framing123",
          createdAt: new Date().toISOString()
        };
        localStorage.setItem("mock_user", JSON.stringify(adminUser));

        const usersList = JSON.parse(localStorage.getItem("mock_users_list") || "[]");
        if (!usersList.some(u => u.email === adminUser.email)) {
          usersList.push(adminUser);
          localStorage.setItem("mock_users_list", JSON.stringify(usersList));
        }

        setUser(adminUser);
        return adminUser;
      }

      const usersList = JSON.parse(localStorage.getItem("mock_users_list") || "[]");
      const matchedUser = usersList.find(u => u.email === email && u.password === password);
      if (matchedUser) {
        setUser(matchedUser);
        return matchedUser;
      }
      throw new Error("Invalid email or password");
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  // Google Login
  const loginWithGoogle = async () => {
    if (!isConfigured) {
      // Mock Google Login
      const mockGoogleUser = {
        uid: "mock-google-uid",
        email: "google.user@example.com",
        displayName: "Google User",
        photoURL: "https://lh3.googleusercontent.com/a/default-user",
        phoneNumber: "1234567890",
        name: "Google User",
        phone: "1234567890",
        role: "user",
        createdAt: new Date().toISOString()
      };
      localStorage.setItem("mock_user", JSON.stringify(mockGoogleUser));
      setUser(mockGoogleUser);
      return mockGoogleUser;
    }

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Sync user profile to Firestore users collection if it doesn't exist
      const userDocRef = doc(db, "users", firebaseUser.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        const userProfile = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || "Google User",
          email: firebaseUser.email || "",
          phone: firebaseUser.phoneNumber || "",
          password: "", // No password for Google account
          role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
          createdAt: new Date().toISOString()
        };
        await setDoc(userDocRef, userProfile);
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          phoneNumber: firebaseUser.phoneNumber || "",
          role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
          ...userProfile
        });
      } else {
        const userData = userDoc.data();
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: userData.name || firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          phoneNumber: userData.phone || firebaseUser.phoneNumber || "",
          role: firebaseUser.email === "rebhedwip6@gmail.com" ? "admin" : "user",
          ...userData
        });
      }

      return firebaseUser;
    } catch (error) {
      console.error("Google login error:", error);
      throw error;
    }
  };

  // Sign out
  const logout = async () => {
    if (!isConfigured) {
      localStorage.removeItem("mock_user");
      setUser(null);
      return;
    }

    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  // Fetch all users
  const fetchAllUsers = async () => {
    if (!isConfigured) {
      return JSON.parse(localStorage.getItem("mock_users_list") || "[]");
    }
    try {
      const usersCol = collection(db, "users");
      const snapshot = await getDocs(usersCol);
      return snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() }));
    } catch (error) {
      console.error("Error fetching all users:", error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    fetchAllUsers
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
