export const generateIntelligenceSynthesis = (atsData, jobData, interviewData) => {
  const synthesis = {
    narrative: "",
    insights: []
  };

  const calculateSlope = (data) => {
    if (data.length < 2) return 0;
    const first = data[0].score;
    const last = data[data.length - 1].score;
    return last - first;
  };

  const getAverage = (data) => {
    if (!data.length) return 0;
    return data.reduce((acc, curr) => acc + curr.score, 0) / data.length;
  };

  const atsSlope = calculateSlope(atsData);
  const jobSlope = calculateSlope(jobData);
  const intSlope = calculateSlope(interviewData);

  const avgAts = getAverage(atsData);
  const avgJob = getAverage(jobData);
  const avgInt = getAverage(interviewData);

  // 1. Generate Narrative
  if (atsData.length === 0 && jobData.length === 0 && interviewData.length === 0) {
    synthesis.narrative = "Insufficient data parameters. Awaiting initial synchronization with user profile metrics.";
    return synthesis;
  }

  let trajectory = "stabilizing";
  if (atsSlope > 5 && jobSlope > 5) trajectory = "accelerating aggressively";
  else if (atsSlope > 0 || jobSlope > 0 || intSlope > 0) trajectory = "showing positive growth";
  else if (atsSlope < -5 || jobSlope < -5 || intSlope < -5) trajectory = "experiencing degradation";

  synthesis.narrative = `System analysis indicates your career readiness is ${trajectory}. `;

  if (avgAts > 80) synthesis.narrative += "Your resume structures are highly optimized for automated parsing. ";
  else if (atsData.length > 0) synthesis.narrative += "Resume optimization remains a critical bottleneck. ";

  if (avgInt > 80) synthesis.narrative += "Interview communication vectors are exceptionally strong, indicating high conversion probability in live rounds.";
  else if (interviewData.length > 0) synthesis.narrative += "Behavioral and technical communication metrics show variance; structured interview practice is highly recommended.";

  // 2. Generate Specific Insights (Nodes)
  if (atsData.length > 1) {
    if (atsSlope > 0) {
      synthesis.insights.push({
        type: 'growth',
        title: 'ATS Trajectory Positive',
        description: `Your resume formatting modifications have yielded a +${atsSlope.toFixed(1)}% improvement over the tracking period.`
      });
    } else if (atsSlope <= 0 && avgAts < 70) {
      synthesis.insights.push({
        type: 'warning',
        title: 'ATS Optimization Plateau',
        description: 'Resume parser matching has stagnated. Consider integrating missing high-value technical keywords.'
      });
    }
  }

  if (jobData.length > 1) {
    if (avgJob > 75) {
      synthesis.insights.push({
        type: 'strength',
        title: 'High Market Alignment',
        description: 'Your skill vector consistently aligns with Tier 1 role requirements.'
      });
    } else {
      synthesis.insights.push({
        type: 'warning',
        title: 'Skill Gap Detected',
        description: 'Job match rates suggest critical missing competencies for your target roles.'
      });
    }
  }

  if (interviewData.length > 2) {
    // Check volatility
    let isVolatile = false;
    for(let i=1; i<interviewData.length; i++) {
      if (Math.abs(interviewData[i].score - interviewData[i-1].score) > 20) {
        isVolatile = true; break;
      }
    }
    if (isVolatile) {
      synthesis.insights.push({
        type: 'anomaly',
        title: 'Performance Volatility',
        description: 'High variance detected in interview answers. System suggests focusing on consistent STAR method delivery.'
      });
    } else if (intSlope > 0) {
      synthesis.insights.push({
        type: 'growth',
        title: 'Communication Progression',
        description: 'Interview responses are becoming structurally sounder and more technically dense.'
      });
    }
  }

  // Fallback insight if none triggered
  if (synthesis.insights.length === 0) {
    synthesis.insights.push({
      type: 'neutral',
      title: 'Data Accumulation Phase',
      description: 'The intelligence engine requires more interaction nodes to generate deep behavioral insights.'
    });
  }

  return synthesis;
};
