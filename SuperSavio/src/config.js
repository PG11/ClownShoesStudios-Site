// All the numbers worth tuning live here.

export const VIEW_W = 480;
export const VIEW_H = 272;
export const TILE = 16;
export const STEP = 1 / 60; // fixed simulation step (seconds)

export const PLAYER = {
  // hitbox at full size (HERO_SIZE in tools/build-sprites.js scales it)
  width: 18,
  height: 44,
  accel: 1100, // px/s² when pressing a direction
  airAccel: 800,
  friction: 1300, // px/s² slowing down on the ground
  maxSpeed: 135, // px/s
  gravity: 1400,
  jumpGravity: 1000, // lighter gravity while rising with jump held
  jumpSpeed: 430,
  airJumpSpeed: 400, // the second jump, with the boots
  maxFall: 560,
  coyoteTime: 0.1, // can still jump this long after walking off a ledge
  jumpBuffer: 0.12, // jump pressed slightly before landing still counts
  stompBounce: 300,
  stompBounceHeld: 470,
  maxHp: 3,
  invulnTime: 1.6,
  // Attack: tap = Riff Shot (hits one target), hold & release = Thunderstruck (pierces)
  shotSpeed: 300,
  shotRange: 0.85, // seconds before a Riff Shot fizzles out
  shotCooldown: 0.18,
  maxShots: 3, // Riff Shots on screen at once, per player
  chargeShowTime: 0.15, // hold this long before the charge aura appears
  chargeTime: 0.8, // hold this long for a full Thunderstruck charge
  boltSpeed: 360,
};

export const START_LIVES = 3;
export const PICKS_PER_LIFE = 100;

export const SCORE = {
  pick: 50,
  stomp: 200,
  zap: 100,
  block: 20,
  flagMax: 5000,
};
