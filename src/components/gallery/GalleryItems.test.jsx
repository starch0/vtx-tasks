import React from 'react';
import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

vi.mock('components/status/PublicStatusPanel', () => ({
  default: () => <div data-testid="public-status-panel" />,
}));

const mockUseWeb3React = vi.fn();
vi.mock('@web3-react/core', () => ({
  useWeb3React: () => mockUseWeb3React(),
}));

import GalleryItems from './GalleryItems';

function renderGallery() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <GalleryItems />
    </MemoryRouter>
  );
}

describe('FE-11 Gallery Asset Drawer', () => {
  test('opens the asset drawer when clicking "View Asset" and shows wallet gating when disconnected', async () => {
    mockUseWeb3React.mockReturnValue({ account: null, library: null });

    renderGallery();

    // Click the first card CTA.
    const viewButtons = screen.getAllByRole('button', { name: /view asset/i });
    await userEvent.click(viewButtons[0]);

    // Drawer content should be visible.
    expect(await screen.findByText(/asset metrics/i)).toBeInTheDocument();

    // Wallet gating message and disabled actions.
    expect(screen.getByText('Wallet connection required to participate.')).toBeInTheDocument();

    const requestAccess = screen.getByRole('button', { name: /request access/i });
    const goToPresale = screen.getByRole('button', { name: /go to presale/i });
    expect(requestAccess).toBeDisabled();
    expect(goToPresale).toBeDisabled();
  });

  test('opens the asset drawer when clicking the card container', async () => {
    mockUseWeb3React.mockReturnValue({ account: null, library: null });

    renderGallery();

    // The card container is rendered as a role=button.
    const card = screen.getByRole('button', { name: /vx-101/i });
    await userEvent.click(card);

    expect(await screen.findByText(/asset metrics/i)).toBeInTheDocument();
  });

  test('enables investment actions when wallet is connected', async () => {
    mockUseWeb3React.mockReturnValue({ account: '0xabc', library: {} });

    renderGallery();

    await userEvent.click(screen.getAllByRole('button', { name: /view asset/i })[0]);
    expect(await screen.findByText(/asset metrics/i)).toBeInTheDocument();

    expect(screen.queryByText('Wallet connection required to participate.')).not.toBeInTheDocument();

    const requestAccess = screen.getByRole('button', { name: /request access/i });
    const goToPresale = screen.getByRole('button', { name: /go to presale/i });
    expect(requestAccess).toBeEnabled();
    expect(goToPresale).toBeEnabled();
  });
});
