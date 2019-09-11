import React from 'react';
import '../assets/styles/Dashboard.scss';

export default class Statistics extends React.Component {
    constructor(props) {
        super(props)
        this.defaultTitle = 'Settings View'
    }

    render() {
        return (
            <div className='mhome-container'>
                <div className='helmer'>{this.defaultTitle}</div>
                <div className='helmer'>Helmer Made this with ♥ and React JS</div>
            </div>
        )
    }
} 
