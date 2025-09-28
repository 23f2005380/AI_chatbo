import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
// Use per-movie videoUrl when available; fall back to a small external sample
import { IoPlayCircleSharp } from "react-icons/io5";
import { AiOutlinePlus } from "react-icons/ai";
import { BiChevronDown } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { addToListAsync, removeFromListAsync } from "../store/myListSlice";
import localPoster from "../assets/home.jpg";

export default function Card({ movieData }) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const myList = useSelector((state) => state.myList);
  const inList = myList.some((m) => m.id === movieData.id);

  // Local add/remove is handled inline on the button to provide immediate feedback

  // Support both TMDB-style and our Firestore normalized fields
  const posterPath = movieData.poster_path || movieData.poster || movieData.backdrop;
  const imageUrl = posterPath
    ? (posterPath.startsWith("http") ? posterPath : `${posterPath}`)
    : localPoster;

  return (
    <Container
      className={isHovered ? 'hover-active' : ''}
      tabIndex={0}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        // If focus moved to an element inside the container, keep hover state
        const next = e.relatedTarget;
        if (next && e.currentTarget.contains(next)) return;
        setIsHovered(false);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Always-visible add/remove button for mobile/quick access */}
      <button
        className={`floating-list-btn ${inList ? 'in-list' : ''}`}
        onClick={() => {
          if (inList) dispatch(removeFromListAsync(movieData.id));
          else dispatch(addToListAsync(movieData));
          try {
            window.dispatchEvent(new CustomEvent("myListLocal", { detail: { action: inList ? 'removed' : 'added', name: movieData.name || movieData.title } }));
          } catch (e) {}
        }}
        aria-label={inList ? 'Remove from My List' : 'Add to My List'}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (inList) dispatch(removeFromListAsync(movieData.id));
            else dispatch(addToListAsync(movieData));
            try { window.dispatchEvent(new CustomEvent("myListLocal", { detail: { action: inList ? 'removed' : 'added', name: movieData.name || movieData.title } })); } catch (err) {}
          }
        }}
      >
        <AiOutlinePlus />
      </button>
      <img
        src={imageUrl}
        alt={movieData.name || movieData.title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = localPoster;
        }}
        tabIndex={0}
        role="button"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') navigate('/player', { state: { movie: movieData } });
        }}
      />

      {isHovered && (
        <div className="hover" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <div className="image-video-container" style={{backgroundColor: '#934d4dff'}}>
              <img
                src={imageUrl}
                alt={movieData.name || movieData.title}
                onClick={() => navigate("/player", { state: { movie: movieData } })}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://imgs.search.brave.com/0WyXrxI3IVTbF8GBRpz6cQbmqLQXRDDXTS1z01-OC7s/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9j/bG9zZXVwLXNjYXJs/ZXQtbWFjYXctZnJv/bS1zaWRlLXZpZXct/c2NhcmxldC1tYWNh/dy1jbG9zZXVwLWhl/YWRfNDg4MTQ1LTM1/NDAuanBn';
                }}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') navigate('/player', { state: { movie: movieData } });
                }}
              />
              <video
                src={movieData.videoUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"}
                autoPlay
                loop
                muted
                onClick={() => navigate("/player", { state: { movie: movieData } })}
              />
            </div>

          <div className="info-container flex container" style={{position : "absolute", bottom : "-10px"}}>
            <h3 className="name" onClick={() => navigate("/player")}>
              {movieData.name || movieData.title}
            </h3>

            <div className="controls flex j-between">
              {/* Play button */}
              <button
                className="btn play-btn"
                onClick={() => {
                  // navigate to player with movie data in state
                  navigate("/player", { state: { movie: movieData } });
                }}
                aria-label="Play"
              >
                <IoPlayCircleSharp />
                <span>Play</span>
              </button>

              {/* More info button */}
              <button
                className="btn info-btn"
                onClick={() => navigate("/player", { state: { movie: movieData } })}
                aria-label="More info"
              >
                <BiChevronDown />
                <span>Info</span>
              </button>

              {/* Removed duplicate My List button here; use floating button for add/remove to keep UI consistent */}
            </div>

            <div className="genres flex">
              <ul className="flex">
                {movieData.genres?.map((genre) => (
                  <li key={genre}>{genre}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}

const Container = styled.div`
  max-width: 230px;
  width: 230px;
  height: 140px; /* reserve thumbnail space so image shows before hover */
  cursor: pointer;
  position: relative;
  z-index: 600; /* ensure card sits above transformed hover panels when needed */

  img {
    border-radius: 0.2rem;
    width: 100%;
    height: 140px; /* fixed thumbnail height so image is visible before hover */
    object-fit: cover;
    z-index: 1;
  }

  .floating-list-btn {
    position: absolute;
    bottom: 8px;
    left: 8px; /* overlay the thumbnail/video like a play button */
    background: rgba(0,0,0,0.6);
    border: 1px solid rgba(255,255,255,0.12);
    color: white;
    width: 28px;
    height: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    z-index: 500; /* ensure it sits above hover preview */
    cursor: pointer;
    opacity: 0;
    transform: translateY(4px) scale(0.95);
    transition: opacity 140ms ease, transform 140ms ease, background 120ms;
    pointer-events: none;
    box-shadow: 0 4px 10px rgba(0,0,0,0.45);
  }

  .floating-list-btn svg { font-size: 0.9rem; }

  /* show add button on hover or when card receives keyboard focus */
  &:hover .floating-list-btn,
  &:focus-within .floating-list-btn {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
    background: rgba(0,0,0,0.8);
  }
  /* keep the add button visible when the hover preview/panel is active */
  &.hover-active .floating-list-btn {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
    background: rgba(194, 75, 75, 0.85);
  }

  .floating-list-btn.in-list {
    background: rgba(255,255,255,0.14);
    color: #ffd700;
  }

  .hover {
    position: absolute;
    top: -120px;
    left: -60px;
    width: 320px;
    height: 360px;
    background-color: #181818;
    border-radius: 0.5rem;
    box-shadow: rgba(0, 0, 0, 0.75) 0px 3px 15px;
    z-index: 80; /* slightly lower than card z-index so floating button remains clickable */
    overflow: hidden;
    transform: scale(0.9);
    transform-origin: top left;
    opacity: 0;
    transition: all 0.3s ease-in-out;
    pointer-events: auto;
  }

  &:hover .hover {
    transform: scale(1);
    opacity: 1;
    pointer-events: auto;
  }

  .hover .image-video-container {
    position: relative;
    width: 100%;
    height: 55%;
    border-radius: 0.5rem 0.5rem 0 0;
    overflow: hidden;

              <img
                src={imageUrl}
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: absolute;
                  e.currentTarget.src = localPoster;
      left: 0;
      pointer-events: none; /* prevent video/image from blocking clicks */
    }

    video {
      z-index: 5;
    }
  }

  .hover .info-container {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    position: relative;
    z-index: 10;

    h3 {
      font-size: 1rem;
      color: white;
      margin: 0;
      cursor: pointer;
    }

    .controls {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      pointer-events: auto; /* enable clicks on icons */
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.3rem 0.5rem;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.08);
      color: white;
      border-radius: 4px;
      font-size: 0.9rem;
      cursor: pointer;
    }
    .btn span { font-size: 0.85rem; }

    svg {
      font-size: 1.5rem;
      cursor: pointer;
      transition: 0.2s ease-in-out;
      pointer-events: auto;

      &:hover {
        color: #b3b3b3;
      }
    }

    .genres ul {
      display: flex;
      gap: 0.7rem;
      flex-wrap: wrap;
      margin: 0;
      padding: 0;
      list-style: none;

      li {
        font-size: 0.8rem;
        color: #b3b3b3;
      }
    }
  }
`;
