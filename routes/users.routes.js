import { router } from 'express';
const userRouter = Router();

userRouter.get('/', (req,req)=> {
    res.send({title:'get all users'});
});

userRouter.get('/:id', (req,req)=> {
    res.send({title :'get a specific user from id'});
});

userRouter.post('/', (req,res)=>{
    res.send({title:'Create a new user'});
});

userRouter.put(':id', (req,res)=>{
    res.send({title:'update a new user'});
});

userRouter.delete('/id', (req,res)=>{
    res.send({title:'delete a user'});
});

export default userRouter;