import {Router} from 'express';


const router = Router();

router.get( '/clientes', (req, res) => {
    res.send('Nice')
});

export default router;