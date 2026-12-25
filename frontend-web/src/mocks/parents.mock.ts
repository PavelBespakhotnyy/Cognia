export interface Parent {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  preferredPaymentMethod: 'TRANSFER' | 'CARD';
  children: string[];
}

export const mockParents: Parent[] = [
  {
    id: 'p1',
    firstName: 'Roberto',
    lastName: 'Gómez',
    phone: '+34611111111',
    preferredPaymentMethod: 'TRANSFER',
    children: ['Lucía Gómez'],
  },
  {
    id: 'p2',
    firstName: 'María',
    lastName: 'Ruiz',
    phone: '+34622222222',
    preferredPaymentMethod: 'CARD',
    children: ['Carlos Ruiz'],
  },
];