else if (CurrentSort == ESortType::BUBBLE)
{
    //float StartTime = GetWorld()->GetTimeSeconds();

    //bool to check inner loop caused any swaps or not
    //if not, means array is sorted
    bool Swapped;

    for (int i = 0; i < AllTiles.Num() - 1; i++)
    {
        Swapped = false;

        for (int j = 0; j < AllTiles.Num() - i - 1; j++)
        {
            //compare j item with j + 1 item
            if (AllTiles[j]->GetTileIndex() > AllTiles[j + 1]->GetTileIndex())
            {
                //add tiles to array for visualization
                TileSwap1.Add(AllTiles[j]);
                TileSwap2.Add(AllTiles[j + 1]);

                //swap tiles
                SwapTileIndeces(AllTiles[j], AllTiles[j + 1]);

                //GetWorldTimerManager().SetTimer(SwapTimer, this, &ATileManager::SwapTilesTimer, 0.001f, true);
                //SwapTiles(AllTiles[j], AllTiles[j + 1]);

                Swapped = true;
            }
        }

        //no swaps in inner loop, so break outer loop to stop sorting
        if (!Swapped)
            break;
    }

    //float EndTime = GetWorld()->GetTimeSeconds();

    //GEngine->AddOnScreenDebugMessage(-1, 2.f, FColor::Orange, FString::Printf(TEXT("%f"), (EndTime - StartTime) * 1000000.0f));
}
