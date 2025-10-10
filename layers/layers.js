var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_CitraSatelit_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Citra Satelit<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/CitraSatelit_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12821600.000000, -982725.361436, 12832010.000000, -972850.446785]
        })
    });
var lyr_ZonaKedalamanmeter_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Zona Kedalaman (meter)<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_0.png" /> 0-2<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_1.png" /> 2-5<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_2.png" /> 5-10<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_3.png" /> 10-20<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_4.png" /> 20-30<br />\
    <img src="styles/legend/ZonaKedalamanmeter_2_5.png" /> 30-50<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ZonaKedalamanmeter_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12821600.000000, -982725.361436, 12832010.000000, -972850.446785]
        })
    });
var format_ZonaKedalamanmeter_3 = new ol.format.GeoJSON();
var features_ZonaKedalamanmeter_3 = format_ZonaKedalamanmeter_3.readFeatures(json_ZonaKedalamanmeter_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaKedalamanmeter_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaKedalamanmeter_3.addFeatures(features_ZonaKedalamanmeter_3);
var lyr_ZonaKedalamanmeter_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaKedalamanmeter_3,
maxResolution:0.7001116538065492,
 minResolution:0.00028004466152261963,

                style: style_ZonaKedalamanmeter_3,
                popuplayertitle: 'Zona Kedalaman (meter)',
                interactive: true,
    title: 'Zona Kedalaman (meter)<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_0.png" /> 0-2<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_1.png" /> 2-5<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_2.png" /> 5-10<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_3.png" /> 10-20<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_4.png" /> 20-30<br />\
    <img src="styles/legend/ZonaKedalamanmeter_3_5.png" /> 30-50<br />' });
var format_Daratan_4 = new ol.format.GeoJSON();
var features_Daratan_4 = format_Daratan_4.readFeatures(json_Daratan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Daratan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Daratan_4.addFeatures(features_Daratan_4);
var lyr_Daratan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Daratan_4, 
                style: style_Daratan_4,
                popuplayertitle: 'Daratan',
                interactive: false,
                title: '<img src="styles/legend/Daratan_4.png" /> Daratan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_CitraSatelit_1.setVisible(false);lyr_ZonaKedalamanmeter_2.setVisible(true);lyr_ZonaKedalamanmeter_3.setVisible(true);lyr_Daratan_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_CitraSatelit_1,lyr_ZonaKedalamanmeter_2,lyr_ZonaKedalamanmeter_3,lyr_Daratan_4];
lyr_ZonaKedalamanmeter_3.set('fieldAliases', {'Kelas': 'Kelas', });
lyr_Daratan_4.set('fieldAliases', {'FID': 'FID', });
lyr_ZonaKedalamanmeter_3.set('fieldImages', {'Kelas': 'TextEdit', });
lyr_Daratan_4.set('fieldImages', {'FID': 'TextEdit', });
lyr_ZonaKedalamanmeter_3.set('fieldLabels', {'Kelas': 'inline label - always visible', });
lyr_Daratan_4.set('fieldLabels', {'FID': 'no label', });
lyr_Daratan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});