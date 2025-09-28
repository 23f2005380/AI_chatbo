import React, { useState } from "react";
import styled from "styled-components";
import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { db } from "../utils/firebase-config";

// Seed dataset for development
const SEED = [
  { id: "m_stranger", name: "Stranger Things", poster: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=3b6d2f6d3a9b7d1c3e4f5a6b7c8d9e0f", genres: ["Drama", "Horror", "Sci-Fi"], videoUrl: "" },
  { id: "m_titanic", name: "Titanic", poster: "https://images.unsplash.com/photo-1485841890310-6a055c88698a?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=76d7f3b4f9a0c3d2e1f7b9a8c6d4e2f1", genres: ["Drama", "Romance"], videoUrl: "" },
  { id: "m_johnwick", name: "John Wick", poster: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f5d7b0b6d6a7c8e2b2f4e4b8d8a1c6f", genres: ["Action", "Thriller"], videoUrl: "" },
  { id: "m_godfather", name: "The Godfather", poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=9b2a6fe0e0f1c2d3b4e5f6a7b8c9d0e1", genres: ["Crime", "Drama"], videoUrl: "" },
  { id: "m_interstellar", name: "Interstellar", poster: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=4d6f5eb0e3b6d5a2f1e4c3b2a1d0e9c8", genres: ["Sci-Fi", "Drama"], videoUrl: "" },
  { id: "m_blackpanther", name: "Black Panther", poster: "https://images.unsplash.com/photo-1542204165-22d83e96b0e4?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d", genres: ["Action", "Adventure"], videoUrl: "" },
];

const SEED_TV = [
  { id: "tv_theoffice", name: "The Office", poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd1234", genres: ["Comedy"], videoUrl: "" },
  { id: "tv_breakingbad", name: "Breaking Bad", poster: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=efgh5678", genres: ["Crime", "Drama"], videoUrl: "" },
  { id: "tv_friends", name: "Friends", poster: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=ijkl9012", genres: ["Comedy", "Romance"], videoUrl: "" },
  { id: "tv_stranger", name: "Stranger Things (S)", poster: "https://images.unsplash.com/photo-1542204165-22d83e96b0e4?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=mnop3456", genres: ["Sci-Fi", "Drama"], videoUrl: "" },
];

export default function SeedFirebase() {
  const [busy, setBusy] = useState(false);
  const show = process.env.NODE_ENV === "development" || window.location.search.includes("seed=1");
  if (!show) return null;

  const handleSeed = async () => {
    if (!window.confirm("Seed database? This will DELETE existing movies and replace them.")) return;
    setBusy(true);
    try {
      const colRef = collection(db, "movies");
      const snap = await getDocs(colRef);
      const batch = writeBatch(db);
      snap.forEach((d) => batch.delete(doc(db, "movies", d.id)));
      await batch.commit();

  const batch2 = writeBatch(db);
  SEED.forEach((m) => batch2.set(doc(db, "movies", m.id), m));
  await batch2.commit();

  // Also seed TV shows into a separate `tv` collection
  const batchTv = writeBatch(db);
  SEED_TV.forEach((t) => batchTv.set(doc(db, "tv", t.id), t));
  await batchTv.commit();

  window.dispatchEvent(new CustomEvent("myListLocal", { detail: { action: "seeded", name: "movies_and_tv" } }));
      alert("Seeding complete");
    } catch (err) {
      console.error("Seeding failed", err);
      alert("Seeding failed: " + (err.message || err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Wrapper>
      <button className="seed-btn" onClick={handleSeed} disabled={busy}>
        {busy ? "Seeding..." : "Seed Movies (dev)"}
      </button>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 4000;

  .seed-btn {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 0.5rem 0.8rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 700;
    box-shadow: 0 6px 18px rgba(0,0,0,0.4);
  }
`;
