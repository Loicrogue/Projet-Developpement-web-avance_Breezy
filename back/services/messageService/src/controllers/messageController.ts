import Message from "../models/messageModel";

const addMessage = async(req: any, res: any) => {
    try{
        const newMessage = new Message({
            id_user: req.body.id_authentication,
            id_conversation : req.body.id_conversation,
            content: req.body.content,
            datePost: Date.now(),
            dateLastModif: null,
            medias: req.body.fileName ? [{ pathMedia: req.body.fileName, order: 1 }] : []
        });
        await newMessage.save();
        const conv = await Message.find({ "id_conversation": req.query.id_conv });
        res.status(200).json({conv : conv, id_currentUser: req.query.id_authentication});
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}

const getMessages = async(req: any, res: any) => {
    try{
      const conv = await Message.find({ "id_conversation": req.query.id_conv });
      res.status(200).json({conv : conv, id_currentUser: req.query.id_authentication});
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}

export default { addMessage, getMessages }