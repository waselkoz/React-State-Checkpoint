import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button, Container, Badge } from 'react-bootstrap';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'wassim',
        bio: 'full stack developer',
        imgSrc: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAmAMBIgACEQEDEQH/xAAaAAEAAwEBAQAAAAAAAAAAAAAAAwQFAgEH/8QAMhAAAgIBAQUFBwQDAQAAAAAAAAECAxEEEiExQVEFEyJhcRRCU2KBkaEyUnKxJDPBI//EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwD7iAAABxbbCqO1N4QHZXu1dVWVnal0RR1Grstyl4Y9FzK4FqzXWyfgxBfdleVk5vxTk/qcgAAAH2OoWTh+mbXozkAWq9fbD9eJr7FynWVWtLOzLozJAG8DJo1dlWE/HHo+RpVWwtjtQeUBIAAAAAAHFtka4OUuCA51F8aYZlxfBdTJttldLam9/ToLrZW2OcvocAAAAAAAAAAAAAAA7qtlVNSg8dfM4AGzp743QzHiuK6EpiU2ypmpw5cV1NiqyNkFKLymB2AABl6+/vLNiL8MePmy9qre6olJccbjH4gAAAAAARTk8JNsn02lle8vMYLn1NOqqFUcQjgDNho7pb9nZ9WdewXY4x+5qADHnpLoe436byE3iC/TV3LesS/cgMgEl9M6Z4ksLk+TIwAAAFrQXd3Z3cn4Zf2VRw3gbwIdNb3tMZc+DPQKfac/FCC4cWUibWy2tTPy3EIAAACTT099bscuLIzS7Nr2aXLnJgWoxUYqMVhI6AAAAAAAIr6Y3VuL48n0MeUXGTi1hrkbpm9pV7NkZr3kBTAAAAAXuzJ75V9d6BX0UtnVQ83gAcXPNs38zODqz/ZL+T/s5AAAAbOlWNNXj9qMY19HJS01fksfYCcAAAAAAAAp9pr/AMYvpIuFLtSWK4R6vIGcAAAAA6peLoP5kDyv/bD+SAHepWzfNeeSMtdow2b9r9yKoAAAC92bavFU/VFE9hJwkpR3NcAN0EOnvjdDK4810JgAAAAAAZOut7y9pPMY7kW9bqlXHYg/G/wZgAAAAABJpltaitfMCbs6Gb9rlFACz2jXtUbfOG/6GYbskmmnwZi31Om1wfLh6AcAAAAEnJ4SbfkB1Ccq5bUXhl+nXweFatl9VwKa0174VyPfZdR8Nga0bISXhkn6M6yY/suo5Vs99m1P7JfcDTndXX+uaX1Keo17axSsfMyv7Lf8Nj2W/wCGwIW23lvPqCV6a6PGuX0IpJxeJJr1AAAAAd0Vu62MFz4+gGh2fXsU7T4y3gtRSUUlwQA9K2uo72GYrxx/JZAGCFvaS4sva7S8ba0/mSOuz6YbPeNpyzjHQDnT6HK2ruful6EIwWIRUV5HQAAAAAAAAAHM4RmsSSa8zoAZ+o0OMypzu90o88G6yl2hTHZ71NKXPzAz1x4GpoaO6r2pLxy/BFodK8q2xb/dX/S+AAAAAACpbp5Qm7dPhS5x5MtgCvRqY2vZl4JrjFlghv09d2+SxLlJcSFe06fdjvYLpxAuArV6yqW6T2H0kWIyUlmLTXkB6AAAB5JqKy3hdQPQVp6ymO6Mtt9InH+TqOXc1v7gS36mFb2Y+KzlFEdNEpzVuoeZco8kS06eunfFZlzk+JMAAAAAAAAAAAAAAR2VV2frgmVrdLCvLg5xx0YAFR6i6DwrJfXePa7/AIn4QABX3TeHbL6bi3XpK5ram5SfmwALNVVcF4IJEgAAAAAAAAAH/9k=',
        profession: 'Software Engineer'
      },
      shows: false,
      mountTime: 0
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountTime: prevState.mountTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, mountTime } = this.state;

    return (
      <div className="App">
        <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
          <h1 className="mb-4 text-white">Profile App</h1>

          <Button
            onClick={this.toggleShow}
            variant={shows ? "danger" : "primary"}
            className="mb-4 px-4 py-2 fw-bold"
            style={{ transition: 'all 0.3s ease' }}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </Button>

          {shows && (
            <Card className="profile-card text-center text-white" style={{ width: '22rem', borderRadius: '20px', overflow: 'hidden', border: 'none' }}>
              <div className="card-header-img">
                <Card.Img variant="top" src={person.imgSrc} className="img-fluid" style={{ height: '250px', objectFit: 'cover' }} />
              </div>
              <Card.Body className="p-4" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
                <Card.Title className="h2 fw-bold mb-1">{person.fullName}</Card.Title>
                <Card.Subtitle className="mb-3 text-info fw-bold text-uppercase" style={{ letterSpacing: '1px', fontSize: '0.9rem' }}>{person.profession}</Card.Subtitle>
                <Card.Text className="mb-4" style={{ fontSize: '1rem', opacity: 0.9 }}>
                  {person.bio}
                </Card.Text>
              </Card.Body>
            </Card>
          )}

          <div className="mt-4">
            <Badge bg="light" text="dark" className="p-3 fs-6 rounded-pill shadow-sm">
              Time since mount: <span className="fw-bold text-primary">{mountTime}s</span>
            </Badge>
          </div>
        </Container>
      </div>
    );
  }
}

export default App;
