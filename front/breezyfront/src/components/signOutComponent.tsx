import React from 'react';

const signOutComponent = () => {
    return (
        <div className="flex justify-center">
            <button className="text-2xl text-green-breezy border-2 border-green-breezy rounded-xl hover:text-red-100 hover:bg-red-400 hover:border-red-400 cursor-pointer p-2 font-bold">Se déconnecter</button>
        </div>
    );
};

export default signOutComponent;