import NotificationCounter from "../models/notificationCounterModel";
import NotificationM from "../models/notificationModel";


const setNumberNotificationOneMore = async (id_authentication: number) => {
  try {
        let notif = await NotificationCounter.findOne({ id_authentication });

        if (notif) {
            notif.numberNotif += 1;
        } else {
            notif = new NotificationCounter({
                id_authentication,
                numberNotif: 1,
            });
        }
        await notif.save();
  } catch (err: any) {
    console.log(err);
  }
};

const getNumberNotification = async (req: any, res: any) => {
  try {

    const id_authentication = req.query.id_authentication;

    const counter = await NotificationCounter.findOne({ id_authentication });

    res.status(200).json({
      numberNotif: counter ? counter.numberNotif : 0,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const getNotificationByIdUser = async (req: any, res: any) => {
  try {
    const id_authentication = req.query.id_authentication;

    const notifications = await NotificationM.find({ id_authentication: id_authentication }).sort({ dateNotif: -1 });

    
    if(notifications)
        await NotificationCounter.updateOne(
        { id_authentication },
        { $set: { numberNotif: 0 } });

    res.status(200).json({ notifications });
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const createNotification = async (req: any, res: any) => {
  try {
    const newNotif = new NotificationM({
        typeNotif: req.body.typeNotif,
        id_authentication: req.body.id_authentication,
        pathProfilPicture: req.body.pathProfilPicture,
        nameNotif: req.body.nameNotif,
        dateNotif: Date.now(),
        id_reference: req.body.id_reference,
    });
    await newNotif.save();
    setNumberNotificationOneMore(req.body.id_authentication);
    res.status(200).json({});
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

export default {
  getNumberNotification,
  getNotificationByIdUser,
  createNotification,
};
