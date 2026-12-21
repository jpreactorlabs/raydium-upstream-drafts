import { Raydium } from '@raydium-io/raydium-sdk-v2'
import { Connection, Keypair, clusterApiUrl } from '@solana/web3.js'
import bs58 from 'bs58'
import 'dotenv/config'

export const CLUSTER = (process.env.SOLANA_CLUSTER as 'mainnet' | 'devnet') || 'devnet'
export const connection = new Connection(
  process.env.RPC_URL || clusterApiUrl(CLUSTER === 'mainnet' ? 'mainnet-beta' : 'devnet'),
  'confirmed'
)

export const owner = Keypair.fromSecretKey(bs58.decode(process.env.PRIVATE_KEY!))

export async function initRaydium() {
  return Raydium.load({
    owner,
    connection,
    cluster: CLUSTER,
    disableFeatureCheck: true,
  })
}
