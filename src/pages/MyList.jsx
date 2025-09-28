import React from "react";
import Card from "../components/Card";
import { useSelector } from "react-redux";
import styled from "styled-components";

export default function MyList() {
  const myList = useSelector((state) => state.myList || []);

  return (
    <Wrapper>
      <h2>My List</h2>
      {myList.length === 0 ? (
        <p className="empty">No items in your list yet.</p>
      ) : (
        <div className="grid">
          {myList.map((movie) => (
            <Card key={movie.id} movieData={movie} />
          ))}
        </div>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  padding: 2rem;
  h2 {
    color: white;
    margin: 0 0 1rem 0;
  }
  .empty {
    color: #cfcfcf;
    margin-top: 1rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 1rem 1rem;
    align-items: start;
  }
`;
