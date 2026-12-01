import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    design: {
      type: 'figma',
      
      url: 'https://www.figma.com/design/iOJGOHnkTN2qmQ6U2B9lRw/Cognia?node-id=154-7&t=761bCaGf7IY2858T-0',
    },
    docs: {
      description: {
        component: 'Botones básicos de Cognia. Pasa el ratón sobre el botón en Storybook para ver el estado de Hover (como en el diseño).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Button APPLY
export const Apply: Story = {
  args: {
    children: 'Apply',
    variant: 'primary',
  },
};

// Button CANCEL
export const Cancel: Story = {
  args: {
    children: 'Cancel',
    variant: 'secondary',
  },
};