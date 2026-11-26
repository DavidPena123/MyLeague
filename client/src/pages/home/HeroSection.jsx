import Carousel from "react-bootstrap/Carousel";
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';


const baseballPhotos = Array.from({ length: 10 }, (_, i) => `/images/baseball_pictures/baseball${i + 1}.jpg`);

function HeroSection() {
    return (
        <section>
            <div className="container col-xxl-8 px-4 py-5">
                <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
                    <div className="col-10 col-sm-8 col-lg-6">
                        <Carousel className="hero-carousel" id="carouselExampleAutoplaying" variant="dark" fade indicators={true} controls={false}>
                            {baseballPhotos.map((src, i) => (
                                <Carousel.Item key={src}>
                                    <img
                                        src={src}
                                        className="d-block w-100 hero-photo"
                                        alt={`Tracy Babe Ruth baseball photo ${i + 1}`}
                                        loading={i === 0 ? "eager" : "lazy"}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </div>
                    <div className="col-lg-6">
                        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
                            Register to Play!
                        </h1>
                        <p className="lead">
                            Log in or create an account to register and secure your spot.
                        </p>
                        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                            <Button as={Link} to='/login' className="btn btn-lg px-4 me-md-2 tracy-color">Register</Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;