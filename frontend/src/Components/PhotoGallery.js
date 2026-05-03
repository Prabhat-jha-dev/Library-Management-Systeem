import React, { useState } from 'react'
import './PhotoGallery.css'
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos';

const images = [
    {
        src: "https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Library interior with tall bookshelves",
    },
    {
        src: "https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Classic reading room inside a public library",
    },
    {
        src: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Modern library shelves with organized book rows",
    },
    {
        src: "https://images.pexels.com/photos/256559/pexels-photo-256559.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "University library hall with study desks",
    },
    {
        src: "https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Library corridor lined with books",
    },
    {
        src: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Reading area inside a large library",
    },
    {
        src: "https://images.pexels.com/photos/1036808/pexels-photo-1036808.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Library shelves and study zone with warm lighting",
    },
    {
        src: "https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Book stacks in a quiet library section",
    },
]

function PhotoGallery() {
    const [activeImageIndex, setActiveImageIndex] = useState(-1)

    const openLightbox = (index) => {
        setActiveImageIndex(index)
    }

    const closeLightbox = () => {
        setActiveImageIndex(-1)
    }

    const showPrevImage = () => {
        setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }

    const showNextImage = () => {
        setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }

    return (
        <div className='photogallery-container'>
            <h1 className='photogallery-title'>Photo Gallery</h1>
            <div className="photogallery-images">
                {images.map((item, index) => (
                    <img
                        key={index}
                        src={item.src}
                        alt={item.alt}
                        loading='lazy'
                        role='button'
                        tabIndex={0}
                        onClick={() => openLightbox(index)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                openLightbox(index)
                            }
                        }}
                        onError={(e) => {
                            e.currentTarget.src = "/assets/images/BIN.jpg";
                        }}
                    />
                ))}
            </div>
            <button type='button' className='btn-ui gallery-btn'>VIEW MORE<ArrowForwardIosIcon style={{fontSize:20}}/></button>

            {activeImageIndex >= 0 && (
                <div className='gallery-lightbox' onClick={closeLightbox}>
                    <button type='button' className='gallery-lightbox-close' onClick={closeLightbox}>×</button>
                    <button
                        type='button'
                        className='gallery-lightbox-nav prev'
                        onClick={(e) => {
                            e.stopPropagation()
                            showPrevImage()
                        }}
                    >
                        ‹
                    </button>
                    <div className='gallery-lightbox-content' onClick={(e) => e.stopPropagation()}>
                        <img
                            src={images[activeImageIndex].src}
                            alt={images[activeImageIndex].alt}
                        />
                        <p>{images[activeImageIndex].alt}</p>
                    </div>
                    <button
                        type='button'
                        className='gallery-lightbox-nav next'
                        onClick={(e) => {
                            e.stopPropagation()
                            showNextImage()
                        }}
                    >
                        ›
                    </button>
                </div>
            )}
        </div>
    )
}

export default PhotoGallery