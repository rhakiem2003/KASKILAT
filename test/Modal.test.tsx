// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from '../src/components/ui/Modal';

afterEach(cleanup);

describe('Modal accessibility', () => {
  it('exposes a named dialog and moves focus into it', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { rerender } = render(
      <>
        <button type="button">Buka</button>
        <Modal isOpen={false} onClose={onClose} title="Detail transaksi">
          <button type="button">Simpan</button>
        </Modal>
      </>
    );

    await user.click(screen.getByRole('button', { name: 'Buka' }));
    rerender(
      <>
        <button type="button">Buka</button>
        <Modal isOpen onClose={onClose} title="Detail transaksi">
          <button type="button">Simpan</button>
        </Modal>
      </>
    );

    const dialog = screen.getByRole('dialog', { name: 'Detail transaksi' });
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
  });

  it('keeps focus stable when the parent passes a new close callback', async () => {
    const firstOnClose = vi.fn();
    const secondOnClose = vi.fn();
    const { rerender } = render(
      <Modal isOpen onClose={firstOnClose} title="Detail transaksi">
        <button type="button">Simpan</button>
      </Modal>
    );

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Tutup modal' })).toBe(document.activeElement);
    });
    screen.getByRole('button', { name: 'Simpan' }).focus();

    rerender(
      <Modal isOpen onClose={secondOnClose} title="Detail transaksi">
        <button type="button">Simpan</button>
      </Modal>
    );

    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(screen.getByRole('button', { name: 'Simpan' })).toBe(document.activeElement);
  });

  it('wraps Tab focus between the first and last controls', async () => {
    const user = userEvent.setup();
    render(
      <Modal isOpen onClose={vi.fn()} title="Detail transaksi">
        <button type="button">Simpan</button>
      </Modal>
    );

    const close = screen.getByRole('button', { name: 'Tutup modal' });
    const save = screen.getByRole('button', { name: 'Simpan' });
    await waitFor(() => expect(close).toBe(document.activeElement));
    save.focus();

    await user.tab();
    expect(close).toBe(document.activeElement);
    await user.tab({ shift: true });
    expect(save).toBe(document.activeElement);
  });

  it('does not focus a hidden close control when the modal is non-dismissible', async () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Pilih aksi" dismissible={false}>
        <button type="button">Simpan</button>
      </Modal>
    );

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Simpan' })).toBe(document.activeElement);
    });
  });

  it('restores focus to the trigger after closing', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { rerender } = render(
      <>
        <button type="button">Buka</button>
        <Modal isOpen={false} onClose={onClose} title="Detail transaksi">
          <button type="button">Simpan</button>
        </Modal>
      </>
    );

    screen.getByRole('button', { name: 'Buka' }).focus();
    rerender(
      <>
        <button type="button">Buka</button>
        <Modal isOpen onClose={onClose} title="Detail transaksi">
          <button type="button">Simpan</button>
        </Modal>
      </>
    );

    await user.click(screen.getByRole('button', { name: 'Tutup modal' }));
    rerender(
      <>
        <button type="button">Buka</button>
        <Modal isOpen={false} onClose={onClose} title="Detail transaksi">
          <button type="button">Simpan</button>
        </Modal>
      </>
    );

    expect(screen.getByRole('button', { name: 'Buka' })).toBe(document.activeElement);
  });
});
