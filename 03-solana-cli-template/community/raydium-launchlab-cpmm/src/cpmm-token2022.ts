import {
  CREATE_CPMM_POOL_PROGRAM,
  CREATE_CPMM_POOL_FEE_ACC,
  DEVNET_PROGRAM_ID,
  TxVersion,
} from '@raydium-io/raydium-sdk-v2'
import BN from 'bn.js'
import { CLUSTER, initRaydium } from './config'

async function createCpmmPool(mintAAddress: string, mintBAddress: string) {
  const raydium = await initRaydium()
  const mintA = await raydium.token.getTokenInfo(mintAAddress)
  const mintB = await raydium.token.getTokenInfo(mintBAddress)
  const feeConfigs = await raydium.api.getCpmmConfigs()

  const { execute, extInfo } = await raydium.cpmm.createPool({
    programId: CLUSTER === 'mainnet' ? CREATE_CPMM_POOL_PROGRAM : DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM,
    poolFeeAccount: CLUSTER === 'mainnet' ? CREATE_CPMM_POOL_FEE_ACC : DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_FEE_ACC,
    mintA,
    mintB,
    mintAAmount: new BN(1_000_000_000),
    mintBAmount: new BN(1_000_000_000),
    startTime: new BN(0),
    feeConfig: feeConfigs[0],
    associatedOnly: false,
    ownerInfo: { useSOLBalance: true },
    txVersion: TxVersion.V0,
  })

  const { txId } = await execute({ sendAndConfirm: true })
  console.log('CPMM Pool ID:', extInfo.address.poolId.toBase58())
  console.log('Tx ID:', txId)
}

createCpmmPool(process.env.MINT_A!, process.env.MINT_B!).catch(console.error)
