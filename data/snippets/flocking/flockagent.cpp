//move and rotate
void AFlockAgent::Move(FVector DesiredPosition, float DeltaTime, FRotator DesiredRotation)
{
    FVector Location = GetActorLocation();

    Location += DesiredPosition * DeltaTime;

    SetActorLocation(Location);

    FVector Forward = DesiredPosition - GetActorLocation();
    FRotator Rot = UKismetMathLibrary::MakeRotFromXZ(Forward, FVector::UpVector);

    SetActorRotation(DesiredRotation);
}
