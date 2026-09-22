/* Shared screen-space framing values for the two poses used by the Hero
   handoff. AvatarCanvas consumes these values directly, while the floating
   tags derive the matching projected centre shift from the same source. */
export const AVATAR_HERO_FRAMES = Object.freeze({
    about: Object.freeze({ fill: 0.9, topMargin: 0.13, x: 0 }),
    trajectory: Object.freeze({ fill: 0.84, topMargin: 0.19, x: 0.54 }),
});

const aboutCenterY = AVATAR_HERO_FRAMES.about.topMargin + AVATAR_HERO_FRAMES.about.fill / 2;
const trajectoryCenterY =
    AVATAR_HERO_FRAMES.trajectory.topMargin + AVATAR_HERO_FRAMES.trajectory.fill / 2;

export const AVATAR_HERO_TO_TRAJECTORY_SHIFT = Object.freeze({
    // Avatar x is expressed as a fraction of the visible half-width.
    xVw: (AVATAR_HERO_FRAMES.trajectory.x - AVATAR_HERO_FRAMES.about.x) * 50,
    yVh: (trajectoryCenterY - aboutCenterY) * 100,
});
