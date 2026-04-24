export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://api.etherscan.io/api?module=stats&action=tokensupply&contractaddress=0x353Bfb7541aE8c3e6498F507Bc7C2258B59A97fa"
    );

    const data = await response.json();

    const decimals = 9;
    const totalSupply = Number(data.result) / Math.pow(10, decimals);

    res.status(200).json({
      circulating_supply: totalSupply
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch supply" });
  }
} 
