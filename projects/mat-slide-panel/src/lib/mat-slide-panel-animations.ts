import {
  animate,
  state,
  style,
  transition,
  trigger,
  AnimationTriggerMetadata,
} from '@angular/animations';

// Animation constants (previously from @angular/material/core)
const ANIMATION_DURATION_COMPLEX = '375ms';
const ANIMATION_DURATION_EXITING = '195ms';
const ANIMATION_CURVE_ACCELERATION = 'cubic-bezier(0.4, 0.0, 1, 1)';
const ANIMATION_CURVE_DECELERATION = 'cubic-bezier(0.0, 0.0, 0.2, 1)';

/** Animations used by the Material bottom sheet. */
export const slideFromLeftAnimations: {
  readonly slideFromLeftAnimationsState: AnimationTriggerMetadata;
} = {
  /** Animation that shows and hides a bottom sheet. */
  slideFromLeftAnimationsState: trigger('left', [
    state('void, hidden', style({transform: 'translateX(-100%)'})),
    state('visible', style({transform: 'translateY(0%)'})),
    transition('visible => void, visible => hidden',
      animate(`${ANIMATION_DURATION_COMPLEX} ${ANIMATION_CURVE_ACCELERATION}`)),
    transition('void => visible',
      animate(`${ANIMATION_DURATION_EXITING} ${ANIMATION_CURVE_DECELERATION}`)),
  ])
};


/** Animations used by the Material bottom sheet. */
export const slideFromRightAnimations: {
  readonly slideFromLeftAnimationsState: AnimationTriggerMetadata;
} = {
  /** Animation that shows and hides a bottom sheet. */
  slideFromLeftAnimationsState: trigger('right', [
    state('void, hidden', style({transform: 'translateX(100%)'})),
    state('visible', style({transform: 'translateY(0%)'})),
    transition('visible => void, visible => hidden',
      animate(`${ANIMATION_DURATION_COMPLEX} ${ANIMATION_CURVE_ACCELERATION}`)),
    transition('void => visible',
      animate(`${ANIMATION_DURATION_EXITING} ${ANIMATION_CURVE_DECELERATION}`)),
  ])
};
