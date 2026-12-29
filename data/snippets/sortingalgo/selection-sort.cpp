if (CurrentSort == ESortType::SELECTION)
{
    //float StartTime = GetWorld()->GetTimeSeconds();

    //temp index for comparison
    int MinIndex;

    for (int i = 0; i < AllTiles.Num() - 1; i++)
    {
        MinIndex = i;

        //compare temp index with rest of indeces
        for (int j = i + 1; j < AllTiles.Num(); j++)
        {
            if (AllTiles[j]->GetTileIndex() < AllTiles[MinIndex]->GetTileIndex())
                MinIndex = j;

        }

        //add tiles to array for visualization
        TileSwap1.Add(AllTiles[MinIndex]);
        TileSwap2.Add(AllTiles[i]);

        //swap tile i with temp index
        SwapTileIndeces(AllTiles[MinIndex], AllTiles[i]);

        //GetWorldTimerManager().SetTimer(SwapTimer, this, &ATileManager::SwapTilesTimer, 0.001f, true);
        //SwapTiles(AllTiles[MinIndex], AllTiles[i]);
    }

    //float EndTime = GetWorld()->GetTimeSeconds();

    //GEngine->AddOnScreenDebugMessage(-1, 2.f, FColor::Orange, FString::Printf(TEXT("%f"), (EndTime - StartTime) * 100000000.0f));
}
