import type { Meta } from '@storybook/react';

import { bareLook } from '../../looks/bare';
import { ButtonVisualContext } from '../button/button-visual-context';
import { InputVisualContext } from '../input/input-visual-context';

import { Dialog } from './dialog';
import * as behavior from './Dialog.stories';
import { DialogVisualContext } from './dialog-visual-context';

const meta: Meta<typeof Dialog> = {
  title: 'Behavior/Dialog bare',
  component: Dialog,
  parameters: { authoredLook: true, a11y: { disable: true } },
  decorators: [
    (Story) => (
      <DialogVisualContext value={bareLook.dialog}>
        <ButtonVisualContext value={bareLook.button}>
          <InputVisualContext value={bareLook.input}>
            <Story />
          </InputVisualContext>
        </ButtonVisualContext>
      </DialogVisualContext>
    ),
  ],
};
export default meta;
export const OpenClose = { ...behavior.OpenCloseInteraction, tags: [] };
export const Keyboard = { ...behavior.KeyboardInteraction, tags: [] };
export const FocusTrapAndReturn = { ...behavior.FocusTrapAndReturn, tags: [] };
export const PropDrivenContent = { ...behavior.PropDrivenContent, tags: [] };
export const ComposedSlotsAndNativeProps = {
  ...behavior.ComposedSlotsAndNativeProps,
  tags: [],
};
export const HeaderlessClose = { ...behavior.HeaderlessClose, tags: [] };
export const RepeatedLifetime = { ...behavior.RepeatedLifetime, tags: [] };
export const WithDataAttributes = { ...behavior.WithDataAttributes, tags: [] };
export const CloseButtonFocus = { ...behavior.CloseButtonFocus, tags: [] };

export const NoCloseButton = { ...behavior.NoCloseButton, tags: [] };
