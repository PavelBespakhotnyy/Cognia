import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    design: {
      type: 'figma',
      // Здесь можешь оставить ссылку на свой макет
      url: 'https://www.figma.com/design/iOJGOHnkTN2qmQ6U2B9lRw/Cognia?node-id=154-7&t=761bCaGf7IY2858T-0',
    },
    docs: {
      description: {
        component: 'Базовые кнопки Cognia. Наведи мышку на кнопку в Storybook, чтобы увидеть состояние Hover (как на макете).',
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

// Кнопка APPLY
export const Apply: Story = {
  args: {
    children: 'Apply',
    variant: 'primary',
  },
};

// Кнопка CANCEL
export const Cancel: Story = {
  args: {
    children: 'Cancel',
    variant: 'secondary',
  },
};