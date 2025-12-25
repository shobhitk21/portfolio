import React from 'react';
import '../../pages/Project/ProjectPage.css'
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Swiper */
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper";

/* Img */
const proyectImg = require.context('../../img', true);

const Project = () => {
    return (
        <section className="proyectos" id="proyectos">
            <h2 className="heading">
                <FormattedMessage
                    id='projects'
                    defaultMessage='Projects'
                />
            </h2>
            <div className="proyect-site" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000">
                <Swiper
                    spaceBetween={30}
                    loop={true}
                    grabCursor={true}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination, Autoplay]}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className='proyectos-slider mySwiper'
                >
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./bitenow.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>BiteNow</h3>
                            <p>
                                Multi-Role Food Delivery Platform
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> Redux
                                <span> -</span> Tailwind
                                <span> -</span> JavaScript
                                <span> -</span> NodeJS
                                <span> -</span> MongoDB
                            </p>
                            <a href="https://bitenow-6cko.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/biteNow" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./medimate.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>MediMate</h3>
                            <p>
                                Doctor Appointment Booking System
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> Redux
                                <span> -</span> Tailwind
                                <span> -</span> JavaScript
                                <span> -</span> NodeJS
                                <span> -</span> MongoDB
                            </p>
                            <a href="https://medimate-u0ft.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/mediMate" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./blogify.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>Blogify</h3>
                            <p>
                                Full Stack Blogging Platform
                            </p>
                            <p className="tecnologias">
                                NodeJS
                                <span> -</span> ExpressJS
                                <span> -</span> JavaScript
                                <span> -</span> EJS
                                <span> -</span> MongoDB
                            </p>
                            <a href="https://blogify-q8gi.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/blogify" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./crowdfund.png`)}
                            alt='proyectos'
                        />
                        <div className="content">
                            <h3>CrowdFund</h3>
                            <p>
                                Crowd Funding Website
                            </p>
                            <p className="tecnologias">
                                Solidity
                                <span> -</span> HTML
                                <span> -</span> CSS
                                <span> -</span> MetaMask
                                <span> -</span> Typescript
                            </p>
                            <a href="https://bizthon-psi.vercel.app/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/bizthon" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./aitd-connect.png`)}
                            alt='proyectos'
                        />
                        <div className="content">
                            <h3>AITD Connect</h3>
                            <p>
                                College Management System
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> CSS
                                <span> -</span> TypeScript
                                <span> -</span> ExpressJS
                            </p>
                            <a href="https://aitd-connect.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/AITD-Connect" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./hangman.png`)}
                            alt='proyectos'
                        />
                        <div className="content">
                            <h3>Hangman</h3>
                            <p>
                                Word Guessing Game
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> HTML
                                <span> -</span> CSS
                                <span> -</span> TypeScript
                            </p>
                            <a href="https://hangman-k7yy.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                            <a href="https://github.com/shobhitk21/hangman" className="custom-btn btn-codigo" target="_blank" rel="noopener noreferrer">Repository</a>
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="swiper-pagination"></div>
            </div>
            <Link className="custom-btn btn-codigo portafolio-btn" to="/project">
                <FormattedMessage
                    id='btn-more-projects'
                    defaultMessage='More projects'
                />
            </Link>
            <div className='portafolio-btn'>
                <Link to="/project">
                    <ButtomGet />
                </Link>
            </div>
        </section>

    )
};
export default React.memo(Project);