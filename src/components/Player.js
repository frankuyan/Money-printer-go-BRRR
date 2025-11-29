import React, { useEffect, useRef } from 'react';
import { func, bool, number } from 'prop-types';

/**
 * A wrapper component for the ReactPlayer component.
 *
 * This component provides a consistent interface for playing media from
 * different sources, and handles the playback logic.
 *
 * @param {object} props - The component props.
 * @param {React.ElementType} props.player - The ReactPlayer component to use.
 * @param {boolean} [props.playing=true] - Whether the media is playing.
 * @param {function} props.play - The function to call to play the media.
 * @param {boolean} [props.ready=true] - Whether the media is ready to play.
 * @returns {JSX.Element} The rendered player component.
 */
const Player = ({ player: ReactPlayer, playing, play, ready, ...props }) => {
    const ref = useRef(null);

    useEffect(() => {
        if (playing && ref && ref.current && ref.current.getInternalPlayer())
            play(ref.current.getInternalPlayer());
    });

    return (
        <ReactPlayer
            ref={ref}
            loop
            tabIndex="-1"
            playsinline
            playing={playing}
            {...props}
        />
    );
};

Player.propTypes = {
    player: func.isRequired,
    playing: bool,
    muted: bool,
    playbackRate: number,
    play: func.isRequired,
    ready: bool
};

Player.defaultProps = {
    playing: true,
    muted: true,
    playbackRate: 1,
    ready: true
};

export default Player;
