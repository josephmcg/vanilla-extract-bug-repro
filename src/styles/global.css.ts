import { globalStyle } from '@vanilla-extract/css';

import { tokens } from './tokens.css.ts';

globalStyle('body', { background: tokens.background });
