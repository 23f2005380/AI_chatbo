import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { firebaseAuth } from '../utils/firebase-config';
import Navbar from '../components/Navbar';
import CardSlider from '../components/CardSlider';
import styled from 'styled-components';
import { fetchTvFromFirestore, getGenres } from '../store';

function Tv() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const tvShows = useSelector((state) => state.netflix.tv || []);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    dispatch(getGenres());
    dispatch(fetchTvFromFirestore());
  }, [dispatch]);

  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (currentUser) => {
      if (!currentUser) navigate('/login');
    });
  }, [navigate]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY !== 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Container>
      <div className="navbar">
        <Navbar isScrolled={isScrolled} />
      </div>
      <div className="content">
        <h2>TV Shows</h2>
        {tvShows.length === 0 ? (
          <p className="empty">No TV shows available.</p>
        ) : (
          <CardSlider title="TV Shows" data={tvShows} />
        )}
      </div>
    </Container>
  );
}

export default Tv;

const Container = styled.div`
  .navbar { position: sticky; top: 0; z-index: 100; }
  .content { padding: 3rem 2rem; }
  h2 { color: white; margin: 0 0 1rem 0; }
  .empty { color: #cfcfcf; }
`;