import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../services/firebase";

export const sendMessage = async (chatId, senderId, text) => {
  const msgRef = collection(db, "chats", chatId, "messages");
  await addDoc(msgRef, {
    text,
    senderId,
    timestamp: serverTimestamp(),
  });
};

// chatService.js
export const getChatId = (consumerId, farmerId) => {
  return consumerId < farmerId
    ? `${consumerId}_${farmerId}`
    : `${farmerId}_${consumerId}`;
};

export const listenToMessages = (chatId, callback) => {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("timestamp", "asc")
  );
  return onSnapshot(q, (snapshot) => {
    const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(msgs);
  });
};
