import type { Meta } from '@storybook/react';
import { fn } from 'storybook/test';

import { bareLook } from '../../looks/bare';
import { ButtonVisualContext } from '../button/button-visual-context';
import { InputVisualContext } from '../input/input-visual-context';

import { InputGroup } from './input-group';
import { InputGroupVisualContext } from './input-group-visual-context';
import * as behavior from './InputGroup.stories';

const meta: Meta<typeof InputGroup> = {
  title: 'Behavior/InputGroup bare',
  component: InputGroup,
  parameters: { authoredLook: true },
  args: { onChange: fn(), onFocus: fn(), onBlur: fn(), onClick: fn() },
  decorators: [
    (Story) => (
      <InputVisualContext value={bareLook.input}>
        <ButtonVisualContext value={bareLook.button}>
          <InputGroupVisualContext value={bareLook.inputGroup}>
            <Story />
          </InputGroupVisualContext>
        </ButtonVisualContext>
      </InputVisualContext>
    ),
  ],
};
export default meta;
export const ClickInteraction = { ...behavior.ClickInteraction, tags: [] };
export const KeyboardInteraction = {
  ...behavior.KeyboardInteraction,
  tags: [],
};
export const KeyboardActionOrder = {
  ...behavior.KeyboardActionOrder,
  tags: [],
};
export const WithDataAttributes = { ...behavior.WithDataAttributes, tags: [] };
export const WithTextarea = { ...behavior.WithTextarea, tags: [] };
export const StateMatrix = { ...behavior.StateMatrix, tags: [] };

export const Disabled = { ...behavior.Disabled, tags: [] };
