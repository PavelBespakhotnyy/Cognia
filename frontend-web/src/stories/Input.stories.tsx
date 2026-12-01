import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../components/ui/Input';

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/iOJGOHnkTN2qmQ6U2B9lRw/Cognia?node-id=33-9&t=761bCaGf7IY2858T-0',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { label: 'Email Address', placeholder: 'name@example.com' } };
export const Password: Story = { args: { label: 'Password', placeholder: '••••••••', type: 'password' } };