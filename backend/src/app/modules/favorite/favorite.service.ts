import { Types } from "mongoose";
import QueryBuilder from "../../builder/QueryBuilder";
import { Favorite } from "./favorite.model";

const clientFetchAllFavoriteList = async (clientId: string, query: Record<string, any>) => {
    const result = await Favorite.findOne({ clientId }).populate('favoriteUserIds', 'fullName email profileImage averageRating totalRating')
    return result || {}
}

const toggleFavoriteUser = async (clientId: string, favoriteUserId: string) => {
    let favorite = await Favorite.findOne({ clientId });

    // create document if client has no favorite record yet
    if (!favorite) {
        favorite = await Favorite.create({
            clientId,
            favoriteUserIds: [favoriteUserId],
        });

        return {
            action: "added",
            data: favorite,
        };
    }

    const isExist = favorite.favoriteUserIds.some(
        (id) => id.toString() === favoriteUserId
    );

    if (isExist) {
        // remove from favorite
        favorite.favoriteUserIds = favorite.favoriteUserIds.filter(
            (id) => id.toString() !== favoriteUserId
        );

        await favorite.save();

        return {
            action: "removed",
            data: favorite,
        };
    } else {
        // add to favorite
        favorite.favoriteUserIds.push(new Types.ObjectId(favoriteUserId));
        await favorite.save();

        return {
            action: "added",
            data: favorite,
        };
    }
};

export const favoriteService = {
    clientFetchAllFavoriteList,
    toggleFavoriteUser
}