else if (CurrentSort == ESortType::MERGE)
{
    //temp array
    auto* TempArray = new uint16[AllTiles.Num()];

    for (int i = 0; i < AllTiles.Num(); i++)
        TempArray[i] = AllTiles[i]->GetTileIndex();

    //for (int i = 0; i < AllTiles.Num(); i++)
    //UE_LOG(LogTemp, Warning, TEXT("%d"), TempArray[i]);

    MergeSort(TempArray, 0, AllTiles.Num() - 1);
}

void ATileManager::MergeSort(uint16 TempArray[], int const FirstIndex, int const LastIndex)
{
    if (FirstIndex >= LastIndex)
        return;

    auto MidIndex = FirstIndex + (LastIndex - FirstIndex) / 2;
    MergeSort(TempArray, FirstIndex, MidIndex);
    MergeSort(TempArray, MidIndex + 1, LastIndex);
    Merge(TempArray, FirstIndex, MidIndex, LastIndex);
    //ShowSortResult(FirstIndex, LastIndex);
}

//combining two array while sorting
void ATileManager::Merge(uint16 TempArray[], int const Left, int const Mid, int const Right)
{
    //size for left array, with mid index
    int const LeftArraySize = Mid - Left + 1;

    //size for right array, with mid + 1 index
    int const RightArraySize = Right - Mid;

    //initialize left and right array
    auto* LeftArray = new uint16[LeftArraySize];
    auto* RightArray = new uint16[RightArraySize];

    //setting left and right array value
    for (int i = 0; i < LeftArraySize; i++)
        LeftArray[i] = TempArray[Left + i];

    for (int j = 0; j < RightArraySize; j++)
        RightArray[j] = TempArray[Mid + 1 + j];

    //index for left and right sub-array
    int i = 0, j = 0;

    //index of merged array
    int IndexOfMergedArray = Left;

    //copy data from left and right array to merged array
    while (i < LeftArraySize && j < RightArraySize)
    {
        //if i index of left is smaller than j index of right
        //set i index of left as merged index of temp array
        if (LeftArray[i] <= RightArray[j])
        {
            //TempArrayIndexOld.Add(TempArray[IndexOfMergedArray]);

            //add tiles to array for visualization
            TempArrayTiles.Add(AllTiles[IndexOfMergedArray]);
            TempArrayIndexNew.Add(LeftArray[i]);
            TempArrayPosition.Add(FindLocationOfIndex(LeftArray[i]));

            //setting i index of left as merged index of temp
            TempArray[IndexOfMergedArray] = LeftArray[i];
            i++;
        }

        //if i index of left is bigger than j index of right
        //set j index of right as merged index of temp array
        else
        {
            //TempArrayIndexOld.Add(TempArray[IndexOfMergedArray]);

            //add tiles to array for visualization
            TempArrayTiles.Add(AllTiles[IndexOfMergedArray]);
            TempArrayIndexNew.Add(RightArray[j]);
            TempArrayPosition.Add(FindLocationOfIndex(RightArray[j]));

            //setting j index of right as merged index of temp
            TempArray[IndexOfMergedArray] = RightArray[j];
            j++;
        }

        IndexOfMergedArray++;
    }

    //checking if any item from left array is left to add in merged array
    while (i < LeftArraySize)
    {
        //TempArrayIndexOld.Add(TempArray[IndexOfMergedArray]);
        TempArrayTiles.Add(AllTiles[IndexOfMergedArray]);
        TempArrayIndexNew.Add(LeftArray[i]);
        TempArrayPosition.Add(FindLocationOfIndex(LeftArray[i]));
        TempArray[IndexOfMergedArray] = LeftArray[i];
        i++;
        IndexOfMergedArray++;
    }

    //checking if any item from right array is left to add in merged array
    while (j < RightArraySize)
    {
        //TempArrayIndexOld.Add(TempArray[IndexOfMergedArray]);
        TempArrayTiles.Add(AllTiles[IndexOfMergedArray]);
        TempArrayIndexNew.Add(RightArray[j]);
        TempArrayPosition.Add(FindLocationOfIndex(RightArray[j]));
        TempArray[IndexOfMergedArray] = RightArray[j];
        j++;
        IndexOfMergedArray++;
    }
}
