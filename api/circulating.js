export default function handler(req, res) {
  res.status(200).json({
    circulating_supply: 1000000
  });
}
