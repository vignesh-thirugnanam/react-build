
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Addasmt from './Addasmt';



  test('renders fields and submit button', () => {
    const { nameInput, descInput, submitBtn } = setup();

    expect(nameInput).toBeInTheDocument();
    expect(descInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
    expect(submitBtn).toHaveTextContent('Create');
  });

  test('shows required errors when submitting empty form', async () => {
    const { submitBtn } = setup();

    await userEvent.click(submitBtn);

    // validation messages come from validate(): 'Name is required.' and 'Description is required.'
    expect(
      await screen.findByText(/name is required\./i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/description is required\./i)
    ).toBeInTheDocument();

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  test('clears error after typing', async () => {
    const { nameInput, descInput, submitBtn } = setup();

    // Trigger errors first
    await userEvent.click(submitBtn);
    expect(
      await screen.findByText(/name is required\./i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/description is required\./i)
    ).toBeInTheDocument();

    // Type values to clear errors
    await userEvent.type(nameInput, 'My Assessment');
    await userEvent.type(descInput, 'This is a description');

    // Blur to trigger touched/validation feedback (your code sets touched on blur)
    fireEvent.blur(nameInput);
    fireEvent.blur(descInput);

    // Errors should disappear for the fields we filled and blurred
    expect(screen.queryByText(/name is required\./i)).not.toBeInTheDocument();
    expect(screen.queryByText(/description is required\./i)).not.toBeInTheDocument();
  });

  test('successful submit navigates to "add-asmt"', async () => {
    const { nameInput, descInput, submitBtn } = setup();

    await userEvent.type(nameInput, 'My Assessment');
    await userEvent.type(descInput, 'This is a description');

    // Submit
    await userEvent.click(submitBtn);

    // Your submit logic sets a success message then calls navigate('add-asmt')
    // Verify navigate called with correct route
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('add-asmt');
  });



