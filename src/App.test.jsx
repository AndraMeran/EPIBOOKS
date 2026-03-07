import '@testing-library/jest-dom';
import { render, screen, within } from '@testing-library/react';
import { it, expect, describe, jest } from '@jest/globals';
import App from "./App.jsx"
import userEvent from '@testing-library/user-event';

describe('testApp', () => {
    it('renderizza Welcome', () => {//punto 1
        render(<App />)
        const welcomeTest = screen.queryByText(/Alert/i)

        expect(welcomeTest).toBeInTheDocument()
    })

    it('renderizza 150 card', () => {//punto 2
        render(<App />)
        const cards = screen.queryAllByTestId('bookCard')

        expect(cards).toHaveLength(150)
    })

    it('renderizza comment area', async () => { //punto 3
        render(<App />)
        const cards = screen.queryAllByTestId('bookCard')
        const img = within(cards[0]).queryByRole('img')
        await userEvent.click(img)
        const title = await screen.queryByText(/lista commenti/i)
        expect(title).toBeInTheDocument()

    })
    it('renderizza verifica commenti', async () => { //punto 8
        globalThis.fetch = jest.fn(() =>
            Promise.resolve({
                status: 200,
                ok: true,
                json: () =>
                    Promise.resolve([{
                        "_id": "681791b4aea44d001572c815",
                        "comment": "demo",
                        "rate": 2,
                        "elementId": "0008288798",
                        "author": "alex.abbro@gmail.com",
                        "createdAt": "2025-05-04T16:11:32.923Z",
                        "updatedAt": "2025-05-04T16:11:32.923Z",
                        "__v": 0
                    },
                    {
                        "_id": "68877a821288970015f27bc5",
                        "comment": "Bello",
                        "rate": 4,
                        "elementId": "0008288798",
                        "author": "violantepetrarca@gmail.com",
                        "createdAt": "2025-07-28T13:26:26.462Z",
                        "updatedAt": "2025-07-28T13:26:26.462Z",
                        "__v": 0
                    },]),
            }),
        );
        render(<App />)
        const cards = screen.queryAllByTestId('bookCard')
        const img = within(cards[0]).queryByRole('img')
        await userEvent.click(img)
        const comments = await screen.findAllByTestId('commento')
        expect(comments).toHaveLength(2)

    })
})