import './app.css';
import { useState } from 'react';

export default function App() {
    const [count, setCount] = useState(window.__INITIAL_COUNT__ || 0);

    return (
        <main className="layout">
            <header className="layout__header">
                <div className="layout__container">
                    <h1 className="layout__title">
                        Express + React
                        <span className="layout__subtitle">CLIENT-SIDE RENDERING (ONE REQUEST, ONE RESPONSE)</span>
                    </h1>
                </div>
            </header>
            <div className="layout__content">
                <div className="counter">
                    <div className="counter__card">
                        <h2 className="counter__title">Counter</h2>

                        <div className="counter__display">{count}</div>

                        <div className="counter__controls">
                            <button
                                onClick={() => setCount(count - 1)}
                                className="counter__button counter__button--decrease"
                            >
                                -
                            </button>

                            <button
                                onClick={() => setCount(0)}
                                className="counter__button counter__button--reset"
                            >
                                Reset
                            </button>

                            <button
                                onClick={() => setCount(count + 1)}
                                className="counter__button counter__button--increase"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>)
}