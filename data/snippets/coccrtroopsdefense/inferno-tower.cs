void FixedUpdate()
{
    if(damageType == DamageType.SINGLE)
        ClearAddSort();

    //create function for adding troops in list "troops" in real time
    for (int i = 0; i < troops.Count; i++)
    {
        if (troops[i] != null && Vector3.Distance(transform.position, troops[i].transform.position) <= attackRadius)
        {
            //Single target
            if (damageType == DamageType.SINGLE)
            {
                //Instantiate laserbeams and call damage method inside
                DamageOverTime(troops[i].gameObject);
            }

            //Multiple targets
            else if (damageType == DamageType.AREA)
            {
                //Instantiate laserbeam
                DamageAllTroops(troops[i].gameObject);

                //damage troops
                troops[i].GetComponent<TroopsManager>().TakeDamage(damage / 50f);
            }
        }
    }
}

void DamageAllTroops(GameObject allTroop)
{
    //generate laserbeams for each troops to attack
    if (!attackAllTroops.Contains(allTroop))
    {
        attackAllTroops.Add(allTroop);

        GameObject laser = Instantiate(beam, transform) as GameObject;

        //if(!laserBeams.Contains(laser.GetComponent<LineRenderer>()))
        laserBeams.Add(laser.GetComponent<LineRenderer>());

        laser.GetComponent<LaserBeam>().target = allTroop.transform;

        //Debug.Log(laserBeams.Count);
    }

    //position beams to the center of all troops
    for(int i = 0; i < attackAllTroops.Count; i++)
    {
        if (attackAllTroops[i] != null && laserBeams[i] != null)
        {
            laserBeams[i].SetPosition(0, laserHead.position);
            laserBeams[i].SetPosition(1, attackAllTroops[i].GetComponentInChildren<MeshRenderer>().gameObject.transform.position);

            //attackAllTroops[i].GetComponent<TroopsManager>().TakeDamage(damage / 50f);

            //yield return null;
        }

        //if troops died during attack, remove laserbeam and troop from the list
        else if(attackAllTroops[i] == null && laserBeams[i] != null)
        {
            //Debug.Log("Kill");
            laserBeams[i].GetComponent<LaserBeam>().hasTarget = false;
            laserBeams.Remove(laserBeams[i]);

            attackAllTroops.Remove(attackAllTroops[i]);
            //Debug.Log(attackAllTroops.Count);
        }
    }

    //if (attackAllTroops.Count == 1)
    //    Destroy(GetComponentInChildren<LineRenderer>().gameObject);
}

//setting first troop for single targeted Inferno
void DamageOverTime(GameObject troopInside)
{
    //float simpleDamage = 0f;
    //float time = 0f;

    if(!firstTroopInside.Contains(troopInside))
        firstTroopInside.Add(troopInside);

    //Debug.Log(firstTroopInside.Count);

    //firstTroopInside.Sort()

    if (firstTroopInside[0] != null && firstTroopInside[0] == troopInside)
    {
        if (!transform.GetComponentInChildren<LineRenderer>())
        {
            GameObject laser = Instantiate(beam, transform) as GameObject;

            //LineRenderer laserBeam = laser.GetComponent<LineRenderer>();
            // laserBeam.SetPosition(0, laserHead.position);
            //laserBeam.SetPosition(1, t.GetComponentInChildren<MeshRenderer>().gameObject.transform.position);
        }

        LineRenderer laserBeam = GetComponentInChildren<LineRenderer>();
        //firstTroop = true;
        StartCoroutine(ApplyDamage(firstTroopInside[0], laserBeam));
        //Debug.Log("After Starting coroutine");
    }

    else if(firstTroopInside[0] == null)
    {
        LineRenderer laserBeam = GetComponentInChildren<LineRenderer>();
        //Debug.Log(laserBeam.name);
        StopFirstAttack(laserBeam);
        clearTroop = true;
        ClearAddSort();
        //Debug.Log(troops.Count);
    }

}

//damage first troop for single targeted Inferno
IEnumerator ApplyDamage(GameObject t, LineRenderer laser)
{
    float simpleDamage = 0f;

    if (t != null)
    {

        laser.GetComponent<LaserBeam>().target = t.transform;
        laser.SetPosition(0, laserHead.position);
        laser.SetPosition(1, t.GetComponentInChildren<MeshRenderer>().gameObject.transform.position);

        //Debug.Log(troopsInsideSingleTarget[0].name);
        time += Time.fixedDeltaTime;
        simpleDamage = 0;

        if (time % 60 < 1.5f)
        {
            simpleDamage = damage;
            laser.startWidth = 0.2f;
            laser.endWidth = 0.2f;
            t.GetComponent<TroopsManager>().TakeDamage(simpleDamage / 50f);
        }

        else if (time % 60 > 1.5f && time % 60 < 5.25f)
        {
            simpleDamage = damage * 3f;
            laser.startWidth = 0.4f;
            laser.endWidth = 0.4f;
            t.GetComponent<TroopsManager>().TakeDamage(simpleDamage / 50f);
        }

        else
        {
            simpleDamage = damage * 30f;
            laser.startWidth = 0.6f;
            laser.endWidth = 0.6f;
            t.GetComponent<TroopsManager>().TakeDamage(simpleDamage / 50f);
        }
    }

    //newTroop = true;

    //Destroy(transform.GetComponentInChildren<LineRenderer>().gameObject);
    //firstTroopInside.Remove(t);

    yield break;
}

void StopFirstAttack(LineRenderer laserToDestroy)
{
    //Debug.Log("Hi");
    time = 0;
    //Debug.Log(transform.GetComponentInChildren<LineRenderer>());
    laserToDestroy.GetComponent<LaserBeam>().hasTarget = false;
    //firstTroopInside.Remove(t);
}

//clear the list when troop die
void ClearAddSort()
{
    //troops.Clear();

    foreach (TroopsManager t in FindObjectsOfType<TroopsManager>())
    {
        if(!troops.Contains(t))
            troops.Add(t);
    }

    if (clearTroop)
    {
        firstTroopInside.Clear();

        if (firstTroopInside != null)
        {
            firstTroopInside.Sort(SortByDistance);
            //state = State.CHASE;
        }

        clearTroop = false;
    }
}

//sort all troops by distance from tower
int SortByDistance(GameObject a, GameObject b)
{
    float squaredRangeA, squaredRangeB;
    //float squaredRangeB = (b.position - transform.position).sqrMagnitude;

    //if (a != null)
    {
        squaredRangeA = (a.transform.position - transform.position).sqrMagnitude;
        squaredRangeB = (b.transform.position - transform.position).sqrMagnitude;
    }
    // else
    // squaredRangeA = 0f;

    return squaredRangeA.CompareTo(squaredRangeB);
}
