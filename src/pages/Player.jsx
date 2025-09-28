import React from "react";
import styled from "styled-components";
import {BsArrowLeft} from "react-icons/bs";
import { useNavigate, useLocation } from "react-router-dom";

function Player(){
    const navigate = useNavigate();
    const { state } = useLocation();
    const movie = state?.movie || {};
    // Prefer movie-provided video URL, otherwise fall back to a small external sample
    const src = movie.videoUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

    return (
        <Container>
            <div className="player">
                <div className="back">
                    <BsArrowLeft onClick={() => navigate(-1)} />
                </div>
                <video src={src} autoPlay loop controls muted />
            </div>
        </Container>
    );
}

export default Player;
const Container = styled.div`
.player {
width: 100vw;
height: 100vh;
.back {
position: absolute;
padding: 2rem;
z-index: 1;
svg {
font-size: 3rem;
cursor:pointer;
}
}
video {
height: 100%;
width: 100%;
object-fit: cover;
}

`;
