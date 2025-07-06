import React, { useState } from 'react';
function PiSequenceFinder() {
  const [sequence, setSequence] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [piDigits, setPiDigits] = useState('');

  const generatePiDigits = (n) => {
    let pi = '';
    for (let k = 0; k < n; k++) {
      pi += (1 / Math.pow(16, k)) * (
        4 / (8 * k + 1) -
        2 / (8 * k + 4) -
        1 / (8 * k + 5) -
        1 / (8 * k + 6)
      ).toString();
    }
    // Remove the '3.' from the start of Pi and convert to string
    pi = pi.replace('3.', '').replace(/\./g, '');
    setPiDigits(pi);
  };

  const findSequenceInPi = () => {
    setLoading(true);
    generatePiDigits(1000000); // Generate 1000 digits of Pi
    const index = piDigits.indexOf(sequence);

    if (index === -1) {
      setResult(`Sequence ${sequence} not found in Pi`);
    } else {
      setResult(`Sequence ${sequence} found at position ${index}`);
    }
    setLoading(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    findSequenceInPi();
  };

  return (
    <div>
      <h1>Pi Sequence Finder</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={sequence}
          onChange={(event) => setSequence(event.target.value)}
          placeholder="Enter a sequence of digits"
          pattern="\d*"
          title="Sequence must be digits only"
        />
        <button type="submit" disabled={loading || sequence.length === 0}>
          {loading ? 'Searching...' : 'Find Sequence'}
        </button>
      </form>
      {result && <p>{result}</p>}
    </div>
  );
}

export default PiSequenceFinder;