void FixedUpdate()
{
    //check air troop inside certain radius
    CheckForAirTroops();

    for (int i = 0; i < allBuildings.Count; i++)
    {
        if (allBuildings[i] != null)
        {
            //some buildings covers more tiles if they are big in size
            //so setting distance to the edge of the building for troops to go
            Renderer renderer = allBuildings[i].GetChild(0).GetComponent<Renderer>();
            float centerToEdgeDistance = renderer.bounds.size.x;

            //go to the buildings
            if (state == State.CHASE && !(((transform.position - allBuildings[i].position).sqrMagnitude) - centerToEdgeDistance <= attackRadius))
                StartCoroutine(GoToTheBuilding(allBuildings[i]));

            //damage building when in attack radius
            else if (state == State.CHASE && ((transform.position - allBuildings[i].position).sqrMagnitude) - centerToEdgeDistance <= attackRadius)
            {
                StopCoroutine(GoToTheBuilding(allBuildings[i]));
                state = State.ATTACK;

                //Debug.Log(state);
                transform.position = transform.position;
                transform.rotation = Quaternion.Euler(0f, transform.rotation.y, 0f);
                StartCoroutine(DamageBuilding(allBuildings[i].gameObject));
            }
        }
    }
}

void CheckForAirTroops()
{
    List<TroopsManager> troops = new List<TroopsManager>();

    foreach(TroopsManager t in FindObjectsOfType<TroopsManager>())
    {
        //add air troops to list
        if (!troops.Contains(t) && t.troopType != TroopType.AIR)
        {
            troops.Add(t);
        }
    }

    //remove self
    troops.Remove(this);

    //if no troops, then raged
    if(troops.Count == 0)
    {
        aloneInRadius = true;
        rageText.text = "RAGED";
        transform.GetComponentInChildren<MeshRenderer>().material = babyMaterials[1];
    }

    //if more troops on arena
    else if(troops.Count >= 1)
    {
        //Debug.Log("More troops");
        foreach(TroopsManager t in troops)
        {
            Vector3 troopPos = t.transform.position;
            Vector3 babyPos = transform.position;

            //if troop inside certain radius, NO RAGE
            //Debug.Log(t.transform.name + ((troopPos - babyPos).sqrMagnitude));
            if ((troopPos - babyPos).sqrMagnitude <= 250f && t != null)
            {
                aloneInRadius = false;
                rageText.text = "NO RAGE";
                transform.GetComponentInChildren<MeshRenderer>().material = babyMaterials[0];
            }

            //if no troops inside certain radius, RAGE
            else if ((troopPos - babyPos).sqrMagnitude > 250f && t != null)
            {
                aloneInRadius = true;
                rageText.text = "RAGED";
                transform.GetComponentInChildren<MeshRenderer>().material = babyMaterials[1];
            }
        }
    }
}

IEnumerator GoToTheBuilding(Transform building)
{
    resetSpeed = 0.02f;

    if (!remainingBuildings.Contains(building))
        remainingBuildings.Add(building);

    //Debug.Log(remainingBuildings.Count);

    while (state == State.CHASE && building != null)
    {
        transform.LookAt(remainingBuildings[0]);

        //transform.position = Vector3.MoveTowards(transform.position, remainingBuildings[0].position, moveSpeed * Time.fixedDeltaTime / 50f);

        //transform.position = Vector3.Lerp(transform.position, remainingBuildings[0].position, moveSpeed / 50f);

        transform.position += transform.forward * moveSpeed * resetSpeed / 50f;

        yield return null;
    }

    //if (remainingBuildings[0] == null)
    //    yield break;

    //if(remainingBuildings[0] == null)
    remainingBuildings.Remove(building);

    yield break;
}

IEnumerator DamageBuilding(GameObject building)
{
    while (building != null && state == State.ATTACK)
    {
        //Vector3 spawnPos = spawnPoint.transform.forward;
        GameObject fireProjectile = Instantiate(projectile, transform) as GameObject;
        fireProjectile.transform.position = spawnPoint.transform.position;

        //fireProjectile.transform.position = spawnPos;

        //pass the damage inside SHOOT script and when projectile reach destination apply damage
        fireProjectile.GetComponent<Shoot>().target = building.transform;
        fireProjectile.GetComponent<Shoot>().projectileSpeed = projectileSpeed;

        if(aloneInRadius)
            fireProjectile.GetComponent<Shoot>().damage = damage * 2f;

        else
            fireProjectile.GetComponent<Shoot>().damage = damage;

        fireProjectile.GetComponent<Shoot>().isBuilding = true;
        //building.GetComponent<BuildingsManager>().TakeDamage(damage);

        for (int i = 1; i < allBuildings.Count; i++)
        {
            if (allBuildings[i] != null && (building.transform.position - allBuildings[i].transform.position).sqrMagnitude <= 0.3f)
            {
                allBuildings[i].GetComponent<BuildingsManager>().TakeDamage(damage);
            }
        }

        //foreach(BuildingsManager b in allBuildings)
        //{
        //    if((building.transform.position - b.transform.position).sqrMagnitude <= 0.3f)
        //    {
        //        b.GetComponent<>
        //    }
        //}

        yield return new WaitForSeconds(attackSpeed);
    }

    if (building == null && allBuildings.Count > 1)
    {
        state = State.CHASE;
        resetSpeed = 0f;

        ClearAddSort();

        yield break;
        //allBuildings.Sort(SortByDistance);
        //Debug.Log(state);
        //Debug.Log(allBuildings[0].name);
    }
}
