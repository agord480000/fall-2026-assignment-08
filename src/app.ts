import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function parseOperands(query: express.Request['query']): [number, number] | null {
  const a = parseOperand(query.a);
  const b = parseOperand(query.b);
  return a === null || b === null ? null : [a, b];
}

function registerOperation(
  name: string,
  operation: (a: number, b: number) => number,
): void {
  app.get(`/api/v1/${name}`, function (req, res) {
    const operands = parseOperands(req.query);
    if (!operands) {
      res.status(400).json({ error: 'Invalid operands' });
      return;
    }
    res.status(200).json({ result: operation(...operands) });
  });
}

//was easier and shorter than hardcoding for each
registerOperation('add', (a, b) => a + b);
registerOperation('subtract', (a, b) => a - b);
registerOperation('multiply', (a, b) => a * b);

//divide needs a check for /0
app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  const [a, b] = operands;
  if (b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: a / b });
});

// TODO: Implement the add endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <sum of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
//app.get('/api/v1/add', function (req, res) {
//  res.status(501).json({ error: 'Not implemented' });
//});

// TODONE
//  Implement the subtract endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a minus b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
//app.get('/api/v1/subtract', function (req, res) {
//  res.status(501).json({ error: 'Not implemented' });
//});

// TODONE
//  Implement the multiply endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <product of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
//app.get('/api/v1/multiply', function (req, res) {
//  res.status(501).json({ error: 'Not implemented' });
// });

// 
// DONE Implement the divide endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a divided by b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
// - If `b` is 0, return 400: { error: 'Division by zero' }
//app.get('/api/v1/divide', function (req, res) {
//  res.status(501).json({ error: 'Not implemented' });
//});
