import Layout from "../components/Layout";
import WithdrawalRequest from '../components/WithdrawalRequest';
const AffiliatePayment = () => {
    return (
        <Layout title='Affiliates Withdrawal Request'>
            <WithdrawalRequest
            fromUrl ='/withdraw/dashboard/withdrawal-history/marketer' 
            user = 'affiliates'/>
        </Layout>
    
    )
}

export default AffiliatePayment