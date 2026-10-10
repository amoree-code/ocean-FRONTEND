import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/shared/testing/render';
import { ItemForm } from '../-components/item-form';

function setup(onSubmit = vi.fn()) {
  renderWithProviders(
    <ItemForm open title="New" isSubmitting={false} onSubmit={onSubmit} onOpenChange={vi.fn()} />,
  );
  return onSubmit;
}

describe('ItemForm', () => {
  it('submits valid data', async () => {
    const onSubmit = setup();
    await userEvent.type(screen.getByLabelText('Name'), 'Example');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Example', status: 'active' }),
        expect.anything(),
      ),
    );
  });

  it('shows a validation message and does not submit an empty name', async () => {
    const onSubmit = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
