import React from 'react';
import type { PostType } from '../types/PostType';

const Post: React.FC<PostType> = ({ _id, id_parent, id_user, content, tags, mentions, nbLike, datePost, dateLastModif, isPublished, creator, medias, reports, onClick }) => {
    return (
        <div className="mb-5">
            <section id={_id} data-id_parent={id_parent} data-id_user={id_user} className="bg-white border border-green-breezy rounded-xl p-2 w-75" onClick={onClick}>
                <div>
                    <div>
                        <div className='img'>
                            img
                        </div>
                        <h2> {creator.pseudo} </h2>    
                        <h4> {datePost.toString()} </h4>
                    </div>
                    
                    <h4> {creator.at} </h4>
                    <button> subscribe </button>
                </div>
                <div className='content'>
                    {content}
                </div>
                
            </section>
        </div>
    );
};

export default Post;