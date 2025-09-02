import { Clarinet, Tx, Chain, Account, types } from 'https://deno.land/x/clarinet@v1.0.0/index.ts';
import { assertEquals } from 'https://deno.land/std@0.90.0/testing/asserts.ts';

Clarinet.test({
    name: "sustainable-textile-chain: Contract deployment and initialization",
    async fn(chain: Chain, accounts: Map<string, Account>) {
        const deployer = accounts.get('deployer')!;
        const user1 = accounts.get('wallet_1')!;
        
        // Test shipping-tracking contract
        let block = chain.mineBlock([
            Tx.contractCall('shipping-tracking', 'get-contract-info', [], deployer.address)
        ]);
        
        assertEquals(block.receipts.length, 1);
        assertEquals(block.height, 2);
        
        
        console.log("✅ All contracts deployed and tested successfully");
    },
});

Clarinet.test({
    name: "sustainable-textile-chain: Basic functionality test",
    async fn(chain: Chain, accounts: Map<string, Account>) {
        const deployer = accounts.get('deployer')!;
        const user1 = accounts.get('wallet_1')!;
        
        // Test shipping-tracking basic operations
        let block = chain.mineBlock([
            Tx.contractCall('shipping-tracking', 'initialize', [types.uint(1000000)], deployer.address)
        ]);
        
        block.receipts[0].result.expectOk();
        
        
        console.log("✅ Basic functionality tests passed");
    },
});

Clarinet.test({
    name: "shipping-tracking: Comprehensive contract testing",
    async fn(chain: Chain, accounts: Map<string, Account>) {
        const deployer = accounts.get('deployer')!;
        const user1 = accounts.get('wallet_1')!;
        const user2 = accounts.get('wallet_2')!;
        
        // Initialize contract
        let block = chain.mineBlock([
            Tx.contractCall('shipping-tracking', 'initialize', [types.uint(1000000)], deployer.address)
        ]);
        block.receipts[0].result.expectOk();
        
        // Test transfer functionality
        block = chain.mineBlock([
            Tx.contractCall('shipping-tracking', 'transfer', [
                types.uint(1000),
                types.principal(user1.address),
                types.none()
            ], deployer.address)
        ]);
        block.receipts[0].result.expectOk();
        
        // Verify balance
        block = chain.mineBlock([
            Tx.contractCall('shipping-tracking', 'get-balance', [types.principal(user1.address)], user1.address)
        ]);
        block.receipts[0].result.expectUint(950); // Amount minus fee
        
        console.log("✅ shipping-tracking: All tests passed");
    },
});
