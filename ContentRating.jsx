
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1

        }))


      },

      handleDislike: () => {
         this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1

        }))
      
      
      
      
      }


    }
  }
  render() {
    return (
     <>
     <div className= 'content-rating'>
      <p>
      The introductory paragraph is crucial as it sets the stage 
      for the entire text. It typically starts with a broad, engaging 
      opening sentence, gradually narrows the focus to the specific topic, 
      and culminates in a thesis statement. The thesis statement is the single, 
      most important sentence of your text; it explicitly states the main argument or 
      purpose of the writing. A strong introduction grabs the reader's attention and clearly 
      communicates what the reader can expect to learn or consider in the subsequent paragraphs.
      </p>
      <div className= 'rating-buttons'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
        </button>
         <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>

      </div>
     </div>
     </>
    );
  }
}

export default ContentRating;
