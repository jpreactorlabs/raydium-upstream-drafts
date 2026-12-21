import {
  LAUNCHPAD_PROGRAM,
  DEVNET_PROGRAM_ID,
  LaunchpadPoolInitParam,
  CpmmCreatorFeeOn,
  TxVersion,
  getPdaLaunchpadConfigId,
  LaunchpadConfig,
} from '@raydium-io/raydium-sdk-v2'
import { Keypair } from '@solana/web3.js'
import { NATIVE_MINT } from '@solana/spl-token'
import BN from 'bn.js'
import { CLUSTER, initRaydium } from './config'

async function createLaunchLabToken() {
  const raydium = await initRaydium()
  const programId = CLUSTER === 'mainnet' ? LAUNCHPAD_PROGRAM : DEVNET_PROGRAM_ID.LAUNCHPAD_PROGRAM

  const mintKeypair = Keypair.generate()
  const { publicKey: configId } = getPdaLaunchpadConfigId(programId, NATIVE_MINT, 0, 0)
  const configData = await raydium.connection.getAccountInfo(configId)
  if (!configData) throw new Error('LaunchLab config account not found')
  const configInfo = LaunchpadConfig.decode(configData.data)

  const { execute, extInfo } = await raydium.launchpad.createLaunchpad({
    programId,
    mintA: mintKeypair.publicKey,
    decimals: LaunchpadPoolInitParam.decimals,
    name: 'Example LaunchLab Token',
    symbol: 'EXMPL',
    uri: 'https://arweave.net/your-metadata.json',
    migrateType: 'cpmm',
    configId,
    configInfo,
    creatorFeeOn: CpmmCreatorFeeOn.OnlyTokenB,
    supply: LaunchpadPoolInitParam.supply,
    totalSellA: LaunchpadPoolInitParam.totalSellA,
    totalFundRaisingB: LaunchpadPoolInitParam.totalFundRaisingB,
    totalLockedAmount: LaunchpadPoolInitParam.totalLockedAmount,
    txVersion: TxVersion.V0,
    slippage: new BN(100),
    buyAmount: new BN(1000),
    createOnly: true,
    extraSigners: [mintKeypair],
    computeBudgetConfig: { units: 600000, microLamports: 100000 },
  })

  const { txIds } = await execute({ sequentially: true })
  console.log('LaunchLab Pool ID:', extInfo.address.poolId.toBase58())
  console.log('Mint Address:', mintKeypair.publicKey.toBase58())
  console.log('Tx IDs:', txIds)
}

createLaunchLabToken().catch(console.error)
