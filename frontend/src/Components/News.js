import React from 'react'
import './News.css'

const competitions = [
    { title: 'Reading Marathon 2026', desc: 'Submit your reading log by 30 April. Top readers win premium memberships.' },
    { title: 'Book Review Challenge', desc: 'Write a 300-word review on any non-fiction book. Last date: 22 April.' },
    { title: 'Storytelling Contest', desc: 'Open for classes 6-10. Regional language entries are welcome.' },
    { title: 'Poetry Recital', desc: 'Participate in the Friday literature evening at 5:30 PM in Hall B.' },
    { title: 'Poster Making Event', desc: 'Theme: Read More, Learn More. Materials provided by the library.' },
]

const quizzes = [
    { title: 'Weekly Literature Quiz', desc: 'Friday 4:00 PM. Scoreboard updates live on the notice board.' },
    { title: 'General Knowledge Quiz', desc: 'New set of 25 questions released every Monday.' },
    { title: 'Science and Discovery Quiz', desc: 'Join team mode with up to 3 members.' },
    { title: 'History Quiz Night', desc: 'Saturday evening challenge with certificates for top 10 scorers.' },
    { title: 'Digital Skills Quiz', desc: 'Test internet safety and digital literacy fundamentals.' },
]

function News() {
    return (
        <div className='news-container' id='updates'>
            <div className='news-heading-wrap'>
                <p className='news-eyebrow'>Campus Library Bulletin</p>
                <h2 className='news-title'>Updates for You</h2>
            </div>
            <div className='news-data'>
                <div className='news-track'>
                    <div className='news-track-head'>
                        <h3 className='news-subtitle'>Competitions</h3>
                        <span className='news-count'>{competitions.length} Live</span>
                    </div>
                    <div className='news-event-list'>
                        {competitions.map((item) => (
                            <div className='news-competition-event' key={item.title}>
                                <p className='news-event-tag'>Open Now</p>
                                <p>{item.title}</p>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='news-track'>
                    <div className='news-track-head'>
                        <h3 className='news-subtitle'>Online Quiz</h3>
                        <span className='news-count'>{quizzes.length} Running</span>
                    </div>
                    <div className='news-event-list'>
                        {quizzes.map((item) => (
                            <div className='news-quiz-event' key={item.title}>
                                <p className='news-event-tag'>This Week</p>
                                <p>{item.title}</p>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default News
