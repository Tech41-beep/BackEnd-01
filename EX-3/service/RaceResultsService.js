
import { Duration } from "../model/Duration.js";
import { RaceResult } from "../model/RaceResult.js";
import fs from "fs";
/**
 * This class handle the race results management system.
 */
export class RaceResultsService {
  /**
   * The list of race results.
   * @type {Array<RaceResult>}
   * @private
   */
  _raceResults = [];

  get raceResults() {
    return this._raceResults;
  }

  /**
   * Adds a new race result to the race list.
   * @param {RaceResult} result - The prace result.
   */
  addRaceResult(result) {
    // TODO
    if(!(result instanceof RaceResult)) {
      throw new Error("Invalid result type.expected instance of race result");
    }else{
    this._raceResults.push(result);
}
  }
  

  /**
   * Saves the race results list to a JSON file.
   * @param {string} filePath - The path to the file where data should be saved.
   */
  saveToFile(filePath) {
    // TODO
  try{
    const data = JSON.stringify(this._raceResults , null ,2);
    fs.writeFileSync(filePath, data, "utf8");
  }catch(error){
   console.log(error);
}
  }

  /**
   * Loads the race results list from a JSON file.
   * @param {string} filePath - The path to the file to load data from.
   * @returns {boolean} True if loading was successful, false otherwise.
   */
  loadFromFile(filePath) {
    // TODO
    try{
      const data = fs.readFileSync(filePath, "utf-8");
      const jsonData = JSON.parse(data);

      this._raceResults = jsonData.map((item) => {
        const participantId = item.participantId || item.participant_id;
        // determine total seconds from possible shapes in JSON
        let totalSeconds = 0;
        if (item.time && typeof item.time._totalSeconds === "number") {
          totalSeconds = item.time._totalSeconds;
        } else if (item.duration && typeof item.duration._totalSeconds === "number") {
          totalSeconds = item.duration._totalSeconds;
        } else if (typeof item._totalSeconds === "number") {
          totalSeconds = item._totalSeconds;
        } else if (typeof item.seconds === "number" || typeof item.minutes === "number") {
          totalSeconds = (item.minutes || 0) * 60 + (item.seconds || 0);
        }

        const duration = new Duration(totalSeconds);
        return new RaceResult(participantId, item.sport, duration);
      });
      return true;

    }catch(error){
      console.log(error);
    } 
    return false ;
  }

  /**
   * Retrieves the race time for a given participant and sport.
   * @param {string} participantId - Participant ID.
   * @param {string} sport - Sport name.
   * @returns {Duration|null} Duration if found, else null.
   */
  getTimeForParticipant(participantId, sport) {
       // TODO
       const result = this._raceResults.find(
        r => r.participantId ==  participantId &&
        r.sport == sport
       )
       return result ? result.duration : null ;
  }

  /**
   * Computes the total time for a given participant by summing their race times.
   * @param {string} participantId - The ID of the participant.
   * @returns {Duration|null} The total Duration object if found, otherwise null.
   */
  getTotalTimeForParticipant(participantId) {
        // TODO
        const participantResult = this._raceResults.filter(
          r=> r.participantId == participantId
        )
        if(participantResult.length == 0){
          return null;
        }
        const totalTime = participantResult.reduce((total, current)=>
        total.plus(current.duration), new Duration(0));
        return totalTime;
  }
}
