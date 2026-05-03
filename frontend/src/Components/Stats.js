import React from 'react'
import './Stats.css'
import LibraryBooksIcon from '@material-ui/icons/LibraryBooks';
import LocalLibraryIcon from '@material-ui/icons/LocalLibrary';
import BookIcon from '@material-ui/icons/Book';

const statsData = [
    { id: 'books', icon: LibraryBooksIcon, title: 'Total Books', count: 3254 },
    { id: 'members', icon: LocalLibraryIcon, title: 'Total Members', count: 254 },
    { id: 'reservations', icon: BookIcon, title: 'Reservations', count: 54 },
]

function Stats() {
    return (
        <div className='stats'>
            <h2 className='stats-heading'>Library Snapshot</h2>
            <p className='stats-subheading'>Real-time overview of collection, members, and reservations.</p>
            <div className='stats-grid'>
                {statsData.map((item) => {
                    const Icon = item.icon
                    return (
                        <div className='stats-block' key={item.id}>
                            <Icon className='stats-icon' style={{ fontSize: 54 }} />
                            <p className='stats-title'>{item.title}</p>
                            <p className='stats-count'>{item.count}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Stats