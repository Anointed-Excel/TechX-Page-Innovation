import Layout from "../components/Layout";
import WithdrawalRequest from '../components/WithdrawalRequest';
const StudentPayment = () => {
    return (
        <Layout title='Student Withdrawal Request'>
            <WithdrawalRequest
            fromUrl ='/withdraw/dashboard/withdrawal-history/student' 
            user = 'students'/>
        </Layout>
    
    )
}

export default StudentPayment