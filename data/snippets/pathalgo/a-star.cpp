void UAStarPathFinding::FindPath(FVector StartPos, FVector TargetPos)
{
    //startPos is character's position
    //get starting tile from startPos
    ATile* StartTile = Grid->GetTileFromWorldPoint(StartPos);

    //targetPos is target's position
    //get target tile from targetPos
    ATile* TargetTile = Grid->GetTileFromWorldPoint(TargetPos);

    //add start tile into open tile array
    OpenTileSet.Add(StartTile);

    //add start tile in visited array
    //visisted tile array is just for visualization purpose only
    VisitedTiles.Add(StartTile);

    //perfor Dijkstra until open tile array is empty
    while (OpenTileSet.Num() > 0)
    {
        //set first element of open tile array as curernt tile
        ATile* CurrentTile = OpenTileSet[0];

        //loop thorugh all tiles from open tile array
        for (int32 index = 1; index < OpenTileSet.Num(); index++)
        {
            //if FCost of any tile from array is less than FCost of current tile, set tile with lowest FCost as current tile
            //if FCost is same for any to tiles with lowest FCost value, get tile with minimum HCost
            if (OpenTileSet[index]->GetFCost() < CurrentTile->GetFCost() ||
                (OpenTileSet[index]->GetFCost() == CurrentTile->GetFCost() && OpenTileSet[index]->HCost < CurrentTile->HCost))
            {
                CurrentTile = OpenTileSet[index];
            }
        }

        //remove current tile from open tile array
        OpenTileSet.Remove(CurrentTile);

        //add current tile in close tile set
        ClosedTileSet.Add(CurrentTile);
        //DrawDebugSphere(GetWorld(), CurrentTile->WorldPosition, Grid->TileRadius, 5, FColor::Blue, true, -1, 0, 1.0f);

        //if current tile is target tile, means target is found
        if (CurrentTile == TargetTile)
        {
            //DrawDebugSphere(GetWorld(), CurrentTile->WorldPosition, Grid->TileRadius * 1.2f, 5, FColor::Blue, true, -1, 0, 1.0f);
            GEngine->AddOnScreenDebugMessage(-1, 50.f, FColor::Red, FString::Printf(TEXT("A* Target Found")));

            //trace path find path by traversing each parent node starting from target tile to start tile
            TracePath(StartTile, TargetTile);

            //exit loop as target is found
            return;
        }

        //if target not found
        //traverse through each neighbour tiles of current tile
        for (ATile* NeighbourTile : Grid->GetNeighbourTiles(CurrentTile))
        {
            //if neighbour tile is not walkable
            //or if neighbour tile is close tile set
            if (!NeighbourTile->Walkable || ClosedTileSet.Contains(NeighbourTile))
                continue;

            //calculate cost from start tile to neighbour tile
            //GCost of current tile is equal to distance/cost from start tile to current tile
            //get distance method will return distance/cost from current tile to neighbour tile
            int32 NewCostToNeighbour = CurrentTile->GCost + GetDistance(CurrentTile, NeighbourTile);

            //if calculated cost in last step is less than GCost of neighbour tile
            //or if open tile does not have neighbour tile
            if (NewCostToNeighbour < NeighbourTile->GCost || !OpenTileSet.Contains(NeighbourTile))
            {
                //set GCost of neighbour tile as calculated cost in last step
                NeighbourTile->GCost = NewCostToNeighbour;

                //set HCost of neighbour tile as distance from neighbour tile to target tile
                NeighbourTile->HCost = GetDistance(NeighbourTile, TargetTile);

                //set current tile as parent tile for neighbour tile
                NeighbourTile->ParentTile = CurrentTile;

                //if open tile does not have neighbour tile
                if (!OpenTileSet.Contains(NeighbourTile))
                {
                    //add neighbour tile into open tile array
                    OpenTileSet.Add(NeighbourTile);

                    //add start tile in visited array
                    //visisted tile array is just for visualization purpose only
                    VisitedTiles.Add(NeighbourTile);
                }
            }
        }
    }
}
